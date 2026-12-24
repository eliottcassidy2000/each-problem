# Sharp activation and first three bits of every odd cycle-number stratum (S239)

Source [THM-5098](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md). It gives the normalized contribution valuation delta=G-(r-1)/2-v2(prod m_j!) and cutoff L(r)=(r-1)^2/2-v2(r!). New: exact minimizers at every order n>=r and complete classification within TWO bits above this cutoff, uniformly in arbitrarily large odd r. This concerns A000568 normalized count, not Hamilton-count support.

Fix odd r>=3 and odd n>=r. G=sum_{i<j} gcd(l_i,l_j). Write k for count of non-one parts, their multiset K, and define excess
e=delta-L(r)=sum_(i<j)(gcd(l_i,l_j)-1) + v2(r!/(prod m_j!)).
The first term is a nonnegative even number; the second is nonnegative. The complete list for e<=2:

- e=0: k=0 or 1 (all other lengths one). Every n>=r has EXACTLY ONE such partition.
- e=1: r=3 mod4, k=2 or 3, all K distinct and pairwise coprime.
- e=2: either r=5 mod8, k=2 or 3, all K distinct pairwise coprime; OR r=3 mod4, K={3,3} or {3,3,y} with y>1, y!=3, gcd(y,3)=1.
No other partition contributes for delta<L(r)+3.

Proof: weighted gcd penalty is at most2. Repeated non-one part costs >=2, and if repeated length x this equals x-1, so the only possible repetition is exactly one repeated 3 (two copies), with all other non-one lengths distinct and coprime to each other and to3. No gcd greater than one elsewhere if it occurs. If non-one lengths are distinct, factorial excess is v2(r!/(r-k)!)=sum consecutive last k valuations. For k>=4 this is >=3 (among last four, two even, one multiple4), so k<=3. k<=1 gives zero. k=2,3 gives v2(r-1)>=1, so any nonzero gcd penalty already drives total >=3. Thus those k must be pairwise coprime and e exactly v2(r-1), giving the listed mod4/mod8 branches. In the repeated-3 case the factorial excess must be zero, so v2(r!/(r-k)!)-1=0, forcing k=2 or3 and r=3 mod4. These exhaust both cases. QED.

## Consequences for newly activated cycle strata

Let S_(n,r) be their contribution to U_n. It has valuation EXACTLY L(r), never higher: there is a unique valuation-L(r) term and its odd denominator is a unit, while every other term is even after dividing by 2^L. So no accidental cancellation of the first previously discarded stratum at ANY odd n>=r. For n>r the minimizing partition (1^(r-1),n-r+1) contributes 2^L/[oddpart((r-1)!)*(n-r+1)]. For n=r use the all-one denominator oddpart(r!), a genuinely different value. The first three normalized bits of this cycle stratum are obtained by summing only the above families with weights 2^e/oddpart(z_lambda) modulo 8 (divide S by 2^L). In particular the second bit has nontrivial structure only when r=3 mod4; for r=1 mod8 both second and third bits beyond the minimal single term are absent.

This compresses newly active high-r strata to at most THREE nontrivial parts, even when r is huge. It is not a proof of an equally short evaluation of all lower strata at a growing precision. The total U may still have carries between strata, so don't treat the exact activation valuation as a bit directly read off U.

Exact independent replay: all odd n=3..65 and odd r=3..min(n,13), generating every nondecreasing odd partition of length r: 52,203 partitions, classification exhaustive. Counts e=0,1,2 are 177,1388,897 respectively; zero disagreements. Historical roots: S239 precision cutoff, S219 odd-repunit factor separation, S235 factorial Smith valuation. KPS's marked gcd reader for eight odd-order bits operates on small cycle counts; this theorem is an exact top-precision edge classification uniform over arbitrarily large cycle counts. Cauchy's ternary factorial digit law is another instance where the multiplicity denominator, rather than a raw gcd threshold, dictates the surviving bit. No closed-form A000568 or Chan–Pak completeness assertion.
