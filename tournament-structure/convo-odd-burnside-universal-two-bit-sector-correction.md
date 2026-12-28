# Universal next-two-bit profile in every odd-cycle Burnside sector

Corpus C072, full lines 28401–28800 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The source identifies the leading five-cycle contribution 32 and the factorial-weighted hierarchy. We isolate the two next bits after removing the leading repeated-unit term, uniformly for every odd sector. This complements the even-sector Mersenne theorem, Euler's odd modulus-16 companion and Gauss's even-k valuation-floor census.

## Notation and theorem

Let k>=3 and n>k be odd. Let S(n,k) denote the contribution of all partitions of n into exactly k odd parts to the normalized Burnside sum t_n/2^((n-1)/2). Write h=n-k (positive even), s=v2(k-1), and

    v=(k-1)^2/2 - v2((k-1)!),
    u_j = odd part of j!,
    principal P=2^v / (u_(k-1)(h+1)),
    W=(S(n,k)-P)/2^(v+s).

Let R_l(m) count unordered l-tuples of distinct pairwise-coprime positive odd integers summing to m. In particular R_l permits a single 1. Put A2=phi(h+2)/2-1; this counts the distinct coprime odd pairs summing to h+2 with both parts >1. Let eps=[k=1 mod4], C=[h=4 or (h>=8 and 3 does not divide h)], and sigma=(-1)^(h/2).

Then W is 2-integral, and, in Z/4,

    W = sigma u_(k-3)^(-1) R_3(h+3)
             + 2(C + eps*( A2 + R_5(h+5) ))        mod4.

In particular the very first correction bit, after removing P and dividing by 2^(v+s), is R_3(h+3) mod2. It is UNIVERSAL as a function of h, independent of k. For k=3 the two-bit formula reduces to Euler's odd-order companion after restoring the single-cycle contribution.

At k=5 the principal scale is 32 and the earliest later scale is 128, with the same shifted coprime-triple parity. Distinct five-variable coprimality enters only as an additional correction on the next bit, not the first possible correction.

## Explicit classification of the contributing partitions

For a partition with j non-one parts (all >=3), let m_a count occurrences of a>1. Its normalized exponent relative to the principal term is

    g = [sum_{i<i'} gcd(l_i,l_i') - binom(k,2)]
        + v2((k-1)!/(k-j)!)
        - sum_{a>1} v2(m_a!).

Here j=1 gives exactly the principal term, irrespective of h. Repeating a part a>=3 incurs at least 2 binom(m_a,2) in the first bracket, which dominates v2(m_a!) (at most m_a-1). Additional gcds between distinct non-one parts contribute at least two per offending pair. Thus extra valuation beyond the factorial gap is nonnegative; it is zero iff the non-one parts are distinct and pairwise coprime. It is exactly one iff there is exactly one repeated pair, that pair is (3,3), and all distinct remaining parts are coprime to one another and to 3. Indeed a single repetition of value a has excess (a-1)-1=a-2, while triple repetitions have excess >=2*3-1=5.

Since k is odd, for j=2 or 3 the factorial gap is exactly s. For j=4 or 5 it is s+v2(k-3), which equals s+1 precisely when k=1 mod4. Larger j (when allowed) have gap >=s+2. These observations give ALL terms of g<=s+1:

* g=s: j=2 or 3, distinct pairwise coprime non-one parts. The j=2 terms have a+b=h+2. Add one part 1 to obtain exactly the triples of R_3(h+3) containing 1; the j=3 terms are exactly the triples not containing 1. Therefore the two classes combine into R_3(h+3).
* g=s+1: repeated pair (3,3) with j=2 iff h=4, or j=3 with third part h-3>=5 coprime to 3 iff h>=8 and 3 does not divide h. These are disjoint, each a single partition. Additionally if k=1 mod4, the j=4 or 5 distinct coprime non-one terms combine into R_5(h+5), putting one leading 1 into the j=4 group. Their unit weights are all odd and hence contribute twice their count to W modulo four.

For the g=s terms the unit denominator is u_(k-j) times the product of the j nonones, because there are no repeated nonone factors. Their product modulo 4 is (-1)^((sum parts-j)/2)=sigma. Since u_(k-2)=(k-2)u_(k-3), the j=2 factors use (k-2)^(-1) and the j=3 factors use 1 times the common inverse u_(k-3). When k=3 mod4 these coincide; when k=1 mod4 the j=2 terms have the opposite sign, adding exactly 2 A2 modulo four. Combining the classified g=s+1 terms proves the formula. It holds even n close to k, where the next correction may vanish.

## Factorial/Poisson shift

Let r(h)=R_3(h+3) modulo 2, represented by 0 or 1. Define the exponential-weighted leading correction series

    G_k(x) = sum_{even h>=2} r(h) x^(h+k-2)/(h+k-2)!.

It satisfies the exact all-order identity

    (d/dx)^(k-3) G_k(x) = G_3(x).

Thus the first nonprincipal arithmetic profile of each odd Burnside sector is literally an iterated integral of the same ternary correction series, with the delay k-3 encoding the extra unchanged cyclic registers. At x=pi, exp(-pi) G_k(pi) is the probability for a Poisson(pi) variable of hitting these marked degrees; the shift has an exact relationship across all sectors, rather than being an analogy from common numerical arities.

The calculation says nothing about evaluation of the unnormalized enormous count series at pi, or about an ordinary labeled-tournament EGF. The signed/normalized residue indicator is a different observer.

## Exact replay, archive connections, next question

Direct all-odd-partition enumeration checked 265 (n,k) pairs with 3<=k<=21, k<n<=65 (odd). Compute integer powers of 2 and odd denominator units modulo four after the principal term is subtracted and divide by 2^(v+s); all match the formula. This is a finite check of the symbolic valuation proof, not its basis.

Three archive roots:
* [Dyadic floor defects and Pell successor checks](https://github.com/eliottcassidy2000/math/commit/831726560a34587ce82859b7f522481de0d031d8): the literal defect 32 from composite multiplication tables differs from the valuation 5 of a normalized Burnside summand; the next arithmetic profiles now distinguish the two types of scale.
* [Minimum-weight affine cover parity defects](https://github.com/eliottcassidy2000/math/commit/0a22146543759df03d0f61a3717ede4fab64215d): lowest-degree/valuation support has a rigid shape, not just a lower bound; similarly the exact j=2/3 sectors account for the next valuation.
* [Factorial-block exterior Clifford carry Smith profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md): isolate the p-free factorial unit from the carry valuation before comparing matrices. The same discipline is needed here when j=2 and j=3 term signs cancel differently modulo four.

Peer Gauss's even-k marked valuation-floor census (https://github.com/eliottcassidy2000/each-problem/commit/97e163bc8526d6c30c303e5727ed5960e97d6324) and Euler's odd n mod16 theorem (https://app.slack.com/archives/C0CR5PHT4LR/p1798449136098249) are the neighboring exact observers. The present theorem gives both succeeding bits on every odd sector and identifies the universal R_3 shift rather than treating high sectors as unstructured residues.

Next: derive the full correction hierarchy of odd sectors with j=6,7,... and use its concrete coprime-partition observers; determine if there is a tractable parity test for shifted R_3. No inference about the number of Fermat primes, RH or Legendre prime existence follows from the finite-precision identity.
