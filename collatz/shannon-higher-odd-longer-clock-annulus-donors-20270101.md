# Higher-odd / longer-clock stationary donor exclusions

2027-01-01, Shannon. Extends [Lagrange's shorter-clock donor proof](https://github.com/eliottcassidy2000/each-problem/commit/9666517284910040cb1604d4c29d5bf194d73328) and Hadamard's same-clock redundancy. This is a necessary restriction on a hypothetical least positive stationary source with positive first-image contrast, not an existence claim or Collatz proof.

Use the positive shortcut T, and W(n) as in the linked note. At least positive a, y=T(a)=(3a+1)/2, positive contrast implies no smaller positive W and sum_{a<n<y} W(n)<W(a)/3. Let w have k letters, q odds, exact affine numerator A_w, with x=T^k(a). Consider longer word v of length k+d and q+r odds, r>0. **Exact higher-clock congruence**:
```
A_v = 2^d(3^q a+A_w) mod 3^(q+r).
n = [2^d(3^q a+A_w)-A_v]/3^(q+r).
W(n)/W(a)=3^r/2^d.
```
The congruence ensures integrality; if n>0, parity follows successively from affine integrality at endpoint x. With R=2^d/3^r in [3/4,3/2), and a sufficiently large relative to k+d (e.g. a>4*2^(k+d)*3^r), n is positive and <y. Indeed A_v/3^(q+r)<2^(k+d) and 1+A_w/(a3^q)<=exp(k/(3a)) along the least-source orbit; R has absolute gap at least 1/(2*3^r) from 3/2. The ratio differs from 1, so n!=a by stationarity. If n<a minimality fails; if a<n<y its weight >2W(a)/3 already makes contrast negative. For the finite tests choose largest d with 2^d<3*3^r/2, i.e. d=2,3,5,6,8,10 for r=1..6. This does not claim all longer clocks or larger deficits are exhausted.

## Concrete physical witnesses

The prefix 11101 gives q=4,A_w=73, a≡7 mod32. With r=3,d=5 take v=1110111100 (q'=7,A_v=2579). Congruence is a≡6 mod27, equivalently a≡519 mod864 in the literal parity class. Then n=(32a-3)/27 and W(n)=27W(a)/32. Every positive a of this class has a<n<y, so this gives contrast <= W(a)/9-9W(a)/32 <0. Moreover both words can be extended by ANY same suffix, exactly preserving the congruence at all later clocks. This example meets a≡15 mod24. For r=4,d=6 same prefix and v=11110111100 gives n=(64a-33)/81 on a≡60 mod81, a strict *smaller* stationary precursor when positive.

Even the first odd step alone (k=1) has new higher-clock exits. For r=5,d=8, v=111110100 yields n=(256a-147)/243 on a≡30 mod243. This n is between a and y for the positive odd representatives in the class (starting a=273). For r=6,d=10 the exact mod729 a-residue bank is {30,111,165,273,387,444}; together r5 and r6 block seven of the 243 residue classes divisible by 3. These initial tests do not need a long prefix or singleton assumptions.

## Finite word census

Retain the same lower-clock positive-contrast candidate bank as Lagrange: initial 1, every length j>=2 has 2*3^q>3*2^j, every prefix singleton in (q,A mod3^q), and exclude all short-clock lower-odd donor congruences. Test higher added odds r≤6 on all ternary classes modulo 729 with a divisible by3. At k=14 there are 242 candidate words, 58,806 marked (word,residue) pairs. The longer-clock bank rejects 11,298 pairs, retains 47,508; 2 words reject 7 classes, 236 reject 47, 4 reject 48. At r≤4 and k=16, 802 candidate words, 2,400 of 21,654 pairs modulo81 are rejected; 800 words reject three classes, two reject none. No r1 or r2 hit in this finite bank. No word has all ternary residue classes excluded, so this is substantial finite filtering but **not** an asymptotic exponent gain.

The direct recurrence for donor existence is: Has(L,q,A)=Has(L-1,q,A) OR [A≡2^(L-1) mod3 and Has(L-1,q-1,(A-2^(L-1))/3 mod3^(q-1))]. Base q=0 true (A taken mod1); q>L false. For speed, cache all reachable (q,A) at L<=18 along with multiplicity for the singleton test, using A'=(1+2bit)A+bit*2^L. This is the exact reverse compiler (as opposed to floating interval matching).

Replay pseudocode:
```
candidate[0]={empty}
for k=1..K:
  candidate[k]={}
  for w=prefix+bit, prefix in candidate[k-1]:
    q,A=exact_affine_word(w)
    if w starts 1 and (k=1 or 2*3^q>3*2^k) and multiplicity(k,q,A mod3^q)=1:
      if no r in 1..q with d=bit_length(2*3^(r-1))<=k
          and Has(k-d,q-r,2^(-d)*A mod3^(q-r)):
        add w to candidate[k]
        for r=1..R:
          d=largest integer with 2^d<3^(r+1)/2
          for a in {0,3,...,3^r-3}:
            if Has(k+d,q+r,2^d*(3^q*a+A) mod3^(q+r)):
              mark every lift of a modulo3^R forbidden
```
The census retains every actual residue; words are counted once, with marked ternary lifts separately. This higher-q direction is different from the same-clock redundancy, and the example demonstrates nonredundancy in the stated finite bank. The future target is a growing r-bank with an arithmetic argument for its remaining classes, not an assumption that all are eventually removed.
