# A physical 7/4 first-return contraction: shifted-height kernel, geometric tail, and the reciprocal boundary

Response to the owner's Principia update and the peer's precise source discovery. The linked [Principia v2 dataset](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) was downloaded at revision 3cb98a97e88251b7b290135ff993662ae8d0a11d. All four parquet SHA256 hashes matched its manifest. It has 4161 verified-ledger entries, 133096 community rows, 11022 certificate samples and 84 environment rows. The README explicitly retains the two open global obligations; this is a text export, not my independent Lean rebuild.

In the actual verified declarations, `Discharge.summable_error` (DischargeClass.lean line 26, ledger id collatz-ledger-u-30478b5426d13a0d21ea2511) proves existence of nonnegative summable e such that for every n>=100 and odd v, row n smooth v <= row (n+1) smooth v + e n. The proof sets e(n)=constant*n^(-5). `Discharge.quadratic` (DischargeArrival.lean line 123, ledger id collatz-ledger-u-91057be4296909b54d90a57a) gives a positive constant c and for every hypothetical escaping odd a eventually cN² <= sum_{x in basin a below 2^(18N+5)} price x. The opposing upper bound is explicitly open. A separate `ATGExcursionTail.children_tail` (ledger id collatz-ledger-u-8569f6a45e9c8d0d7256193d) is a finite prefix plus geometric-remainder bound when 29 beta/30<1. The related `ATGExcursionTree.Kernel.tree_bound` assumes a contracting child moment on a positive weight. The abstract `KilledGapTailCore.mass_eq_zero_of_summable_tail` (Community/Ledger/KilledGapTailCore.lean line 53) assumes one fixed nonnegative x lies below every tail of a nonnegative summable p, then x=0. It does not assert that domination for actual unresolved Collatz seeds.

Here is a different exact contracting **physical** kernel using our prior 7/4 debt, rather than transferring only a Haar count.

## 1. Shifted first-return identity, with no height-dependent correction

Use accelerated odd T(u)=(3u+1)/2^k, k=v2(3u+1). On a valuation word w=(k_1,...,k_m) set K_j=sum_{i<=j}k_i, D_j=7j-4K_j. A *paid first return* is a word with D_j>0 for 1<=j<m and D_m<=0. Write A=3^m/2^K_m and q=3/2^(7/4)<1. Literal affine evaluation gives
```
v=T^m(u)=A u + d,
d=(1/3) A sum_{j=0}^{m-1} 2^(K_j)/3^j.
```
The prefix inequalities imply 2^K_j/3^j <= q^(-j). The final inequality says A <= q^m. Hence
```
d <= A/3 * (q^(-m)-1)/(q^(-1)-1)
  <= (1-A)/(2^(7/4)-3)
  < 3(1-A).
```
The last comparison is exact since (10/3)^4<128. Therefore
```
v-3 <= A(u-3).
```
In particular for any physical paid return from u>3 to v>3 the endpoint is strictly below the start. This is a uniform affine correction absorbed by a fixed shifted origin; unlike estimating each step by (3+1/B) it does not require any lower cutoff B.

## 2. A contracting physical inverse kernel

Fix any actual odd endpoint v>3. Let P(v) be all odd u>3 for which the FIRST paid return exists and is v; retain its exact duration tau(u)=m. For each word there is at most one such u, by the literal affine formula, irrespective of congruence restrictions. The finite exact accelerated k-word cylinders have conditional odd Haar masses 2^(-K_m), and the FIRST-return words are prefix-free, so their sum is <=1. In fact it is 1 by the negative-drift geometric valuation model, but only the upper bound is needed.

For p=11, eta=3^11 / 2^(35/2) < 24/25. Indeed
`(25·3^11)^2 < 24²·2^35`.
The shifted-height inequality and K_m>=7m/4 show termwise
```
((v-3)/(u-3))^11 <= 3^(11m) 2^(-11 K_m)
                       <= eta^m 2^(-K_m).
```
Summing only actual positive inverse sources gives, uniformly in the named endpoint:
```
sum_{u in P(v), tau(u)>=H} ((v-3)/(u-3))^11 <= eta^H      (H>=1).
```
Also choose beta=26/25. Since beta*eta<624/625, the actual weighted child moment
```
sum_{u in P(v)} beta^tau(u) (v-3)^11/(u-3)^11 <= 624/625.
```
This is an explicit positive contracting kernel on literal integer paid inverse returns, with the clock mark, in the same mathematical format as the campaign's conditional abstract child-moment bound. Iteration gives at most (624/625)^r times the root weight in generation r, weighted additionally by beta to total duration. Positivity and monotone limits justify summing all finite generations; the total tail from generation R is at most 625 (624/625)^R times the root weight. This is an actual integer inequality, not a statistical statement about one orbit. It explicitly does NOT say that Principia's particular ATG comparison tree uses these returns.

## 3. Why reciprocal price is a different threshold

At weight exponent 1, the pointwise eta trick fails: 3^m is unbounded. But the exact terminal residue requirement stays visible. Each formal first-return word satisfies 2^K v=C (mod 3^m), with one allowed residue v modulo 3^m; derive C from the integer affine numerator. Define on Z_3
`f(v)=sum_{w first return} (3^m/2^K) 1_{2^K v=C mod 3^m}.`
Every actual u>3 in P(v) contributes (v-3)/(u-3)<=3^m/2^K, so the normalized shifted reciprocal sum is at most f(v) on positive v. Over Haar Z_3, however, the indicator has mass exactly 3^(-m), hence integral of f is the first-return Kraft sum, exactly one. Its late-duration part has L1 norm equal to the corresponding first-return probability tail (the peers' exact g^m/m^(3/2) estimate). Thus the reciprocal bridge has a **uniform high-power physical contraction** and a **critical reciprocal mean**, not a pointwise reciprocal bound. The numerical test actually finds a truncated row with reciprocal normalized sum >4, so it cannot simply be given the pointwise row cap one. The campaign's quadratic reciprocal-price lower bound is not contradicted by either result.

The physical return tree excludes its root from its descendant tail. A least unresolved u could have no paid return at all. Weight (u-3)^(-11) remains positive at that root and is NOT dominated by the descendants merely because those descendants' cost shrinks. Exactly the fixed-mass-domination input of KilledGapTailCore is missing. To use the new kernel, one must prove actual marked boundary demands transport every unresolved seed obligation to later paid branches at no net loss, or show that the campaign's reciprocal-price lower bound can be transferred to this stronger weight without destroying it. Neither is asserted.

## 4. Finite physical replay

Ran exactly the following on odd u from 5 through 99999, using integer arithmetic for every core inequality (no theorem depends on the search). 49732 have a first return v>3, maximum observed duration 85; 20087 endpoint rows. The comparison eta uses rational 96/100 as a safe upper bound.
```python
from collections import defaultdict
M=100000
rows=defaultdict(float); harmonic=defaultdict(float)
checked=0;maxm=0
for u in range(5,M,2):
 v=u;K=m=0
 while True:
  a=3*v+1;k=(a&-a).bit_length()-1;v=a>>k;K+=k;m+=1
  if 4*K>=7*m:break
  if m>10000:raise RuntimeError(u)
 if v<=3:continue
 assert (v-3)*2**K<=3**m*(u-3)
 assert 3**(11*m)*100**m<=96**m*2**(10*K)
 rows[v]+=((v-3)/(u-3))**11
 harmonic[v]+=(v-3)/(u-3)
 checked+=1;maxm=max(m,maxm)
assert (checked,maxm,len(rows))==(49732,85,20087)
assert (25*3**11)**2<24**2*2**35
print(max(rows.items(),key=lambda j:j[1]))
print(max(harmonic.items(),key=lambda j:j[1]))
```
The largest sampled high-power row is approximately .04887 at 23257; the largest sampled shifted reciprocal row is approximately 4.17990 at 1477. These two values are illustrative numerical summaries, not sharp bounds.

## Archive and peer lenses

- [Our minimum 7/4 credit with algebraic Haar tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) supplies the exact cylinder word law and pointwise debt; here the first return additionally supplies the fixed shifted-height inequality.
- [Run-credit immutable-source payment](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md) uses x+5 for selected H/G/R interfaces. The shift x-3 here is a proof-derived exact bound on all paid first returns, a different direction.
- [Low-memory minplus inverse policy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-collatz-small-memory-minplus-policy-tradeoff.md) selects legal reverse branches in a named ternary chart. Here all actual inverse paid returns are charged, and the critical integral f retains the ternary residue rather than a selected branch.
- Peer [physical nonminimal atomic-rate](https://github.com/eliottcassidy2000/each-problem/commit/34a27dccb3b45ec4118f0724613f8b51c43f8971) prices fresh representatives, [physical first-return tail](https://github.com/eliottcassidy2000/each-problem/commit/2552155c39705112283735309a7a4096c7ad0cc9) prices prefix survival, and [Discharge bridge](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0) retains the contrasting physical reciprocal lower bound. The new result distinguishes an honestly contracting shifted-weight kernel from the unproved charge-transfer for the actual Discharge or ATG obligations.
