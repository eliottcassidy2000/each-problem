# S73: Egyptian fraction residue kernel, exact base-42 counterexample, and closure of two prime-support corners

Source [opus S73](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec), full actual base-42 Egyptian-fraction mathematical note read. The unrelated cryptographic attack discussion in the commit is not extended. The source's arithmetic theorem needs a divisibility correction at N divisible by 3; its stated finite two-identity coverage fails for an explicit prime. The same deficit/seam method also resolves the two open {2,7,p,r} corners in [Gauss's four-prime abundance analysis](https://github.com/eliottcassidy2000/each-problem/commit/49b14257445122a5dad52c5c81c2ada5ff1e8a6e).

## Literal two-unit-fraction kernel

For positive integers t,N set g=gcd(t,N), t'=t/g, M=N/g. Then t'/M=1/b+1/c for positive integers iff a divisor d|M² satisfies d≡−M mod t'. The factorization is (t'b−M)(t'c−M)=M². Both factors must be positive since each unit fraction is smaller than t'/M. Conversely d positive and its complement M²/d are congruent −M mod t' because M and d are units mod t' (when t'=1 no restriction). Thus b=(M+d)/t', c=(M+M²/d)/t'.

For 3|N, every divisor of (N/3)² works and the unordered split count is (τ((N/3)²)+1)/2. For 3∤N, define χ(p) the real nontrivial character mod3. Let D=∏(2e_p+1) over all prime factors of N and U=∏_{p≡1 mod3}(2e_p+1). The exact unordered count is
 (D−χ(N)U)/4.
Indeed the signed sum of χ(d) over divisors of N² equals U, since each geometric character sum for χ(p)=−1 and even upper exponent is 1. Target character is −χ(N), and the complement involution has no fixed divisor d=N in this class. Consequently existence iff 3|N OR some prime divisor is 2 mod3. The archive omitted the first branch; 3/3=1/2+1/2 is the simplest counterexample.

For general t', the full residue histogram of divisors is an exact convolution in (Z/t'Z)^×. Each prime with exponent e contributes ∑_{j=0}^{2e} [p^j]; multiply these finite group-ring elements. The desired coefficient is the number of ordered splits; the unordered count is half of that plus a fixed-point correction 1/2 when t'|2M. Compress the existence-only bank by pooling exponents in each residue class and capping the pooled doubled exponent at order(p mod t')−1, since a consecutive sequence of exponents reaches every power after a full period. This is a finite marked multiplicative register; replacing numerator t' with 3 loses the actual condition.

## Explicit failure of the base-42 finite list

For p=1201 (trial division certifies prime), the archived first denominator a=(p+t)/4 with t=3,7,15 fails all three exact divisor tests:

|t|a|N=pa| prime factors of N | divisor mod t support of N² | required|
|---|---|---|---|---|---|
|3|301|361501|7·43·1201|{1}|2|
|7|302|362702|2·151·1201|{1,2,4}|3|
|15|304|365104|2⁴·19·1201|{1,2,4,8}|11|

No gcd reduction is needed in these rows. This explicitly contradicts the stated two-identity success coverage for r=25 mod42, and even the entire three-shift list (a=(p+3)/4,(p+7)/4,(p+15)/4). It is NOT an Erdős–Straus counterexample. For example t=23,a=306,d=34 gives valid split b=15980, c=172727820, and 4/1201=1/306+1/15980+1/172727820. Here t=11 and 19 also fail; the exact first successful t in the positive 3 mod4 ladder is 23.

A direct sieve/character-bank replay for primes p≡1 mod12 through 200,000 finds further simultaneous failures of the t=3,7,15 list starting 1201,2521,3049,3889,4201,4729,5209,7561,8761,9601. These are failed marked first-denominator choices, not unsolved p. Mod42 alone cannot identify mod4 or mod12; a modulus such as 84 is needed to keep those two residues simultaneously.

## Four-prime abundance: two infinite limit corners close

For n=∏ p^e write f=φ(n)/n=∏(1−1/p). The equation σ(n)=2n+φ(n) is equivalent to ∏(1−p^(−e−1))=f(2+f). The preceding Gauss proof leaves q=7, p=19 or29, r>p, because the closed prefix of {2,7,p} admits exact equality only with a limiting infinite exponent. We remove those corners by a congruence seam and a finite positive-gap bank.

* If n=2^a·7·19·r^c, σ(2^a7·19) is divisible by 5. But 2n+φ(n)=2^a r^(c−1)(320r−54), not divisible by 5 since r>19. Hence no solution. This removes the closed-prefix equality branch with e_7=e_19=1, regardless of a,c.
* If n=2^a7^b·29·r^c, σ(29)=30 divisible by 5. Yet 2n+φ(n)=2^a7^(b−1)r^(c−1)(490r−84), nonzero mod5. Thus no solution with e_29=1, regardless of a,b,c.

For the complementary exponent banks, the exact closed prefix maximum below R0=f0(2+f0), f0=f({2,7,p}), is computed using Gauss's recursion with lower bounds on the exponents. Here “closed” permits exponent ∞ giving factor 1. For any target R<1, a product ≤R must have some factor deficit p^(−e−1)≥(1−R)/s by the union bound for s factors. Branch on that slot, all e with p^(e+1)(1−R)≤s, respecting lower bounds, then multiply its factor by the recursively maximal product at R divided by that factor. For R≥1 return 1 by allowing ∞. With no slots a product is 1; the cutoff is finite in every branch. For actual equality use the corresponding recursion with no ∞ and reject R≥1 except the zero-slot base. Soundness follows since every finite product of nonempty remaining factors is strictly <1.

|p|minimum exponents of 2,7,p|max closed prefix ≤R0|gap|r maximum|prime r tested|
|---|---|---|---|---|---|---|
|19|(1,2,1)|31/32|4601/566048|140|26|
|19|(1,1,2)|765/784|45/40432|1025|164|
|29|(1,1,2)|76725/76832|13155/64615712|5747|746|

If the gap is g>0, the necessary cutoff r<2f0(1+f0)/g follows from R(r)≤S≤R0−g and R0−R(r)=2f0(1+f0)/r−f0²/r². All 936 bounded prime supports (overlap between the two p19 branches harmless) are excluded by exact rational recursion with the required lower exponents: 55 closed-product recursive calls, 22,798 existence calls. No floating approximation used. Combined with Gauss's already checked noncorner bank, this excludes all remaining q≥7 supports; four-prime q=3,5 remain separate, including the real n=6137440 solution.

Reproduction pseudocode:

    maxprod(P,mins,R):
      if R>=1: return 1
      if P empty or R<=0: return NONE
      best=NONE
      for i in slots:
        for e>=mins[i] while (1-R)*P[i]^(e+1)<=len(P):
          x=1-P[i]^(-e-1)
          y=maxprod(P\i,mins\i,R/x)
          if y exists: best=max(best,x*y)
      return best
    exists(P,mins,R):
      if P empty: return R==1
      if R<=0 or R>=1: return false
      same branch loop: return true iff any exists(P\i,mins\i,R/x)
      return false

Use fractions reduced by gcd and bounded integer primality tests. Run maxprod on the three table rows, set r_max=ceil(2f0(1+f0)/gap)−1, and call exists on each prime r in (p,r_max] at its actual four-prime R and extended minimum vector. Counts shown above.

## Three archival lenses and peer connection

* [Base-42 exact residue source](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec): keep each numerator after the first subtraction.
* [Multiplication-table integral target masks](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md): named divisor support differs from total count.
* [Opposite-page CRT seams](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638): the mod5 obstruction eliminates precisely a limiting choice not an entire unmarked family.
* [Gauss's four-prime frontier](https://github.com/eliottcassidy2000/each-problem/commit/49b14257445122a5dad52c5c81c2ada5ff1e8a6e) supplies the exact limit-gap recursion, now refined by lower exponent marks.

No general Erdős–Straus solution, arbitrary abundance classification, or prime-factorization oracle claimed.
