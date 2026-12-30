# Corpus C050: Fermat product floor-defect valuation and fourth-power criterion

Read the verified owner-supplied transcript lines 24501–25000 completely, hash 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The corpus treats the coincidence of floor defect 32 at 15 and a prime-normalized third coordinate at 23. This extends the two-prime statement to *every constructible odd composite*, including any future Fermat primes. No raw transcript is published.

Let n=product_{j in J} F_j, with distinct F_j=2^(2^j)+1 all prime and |J|>=2. By the provided floor identities, Delta(n)=2 Z_times(n)-Z_3(n), where ordered nonzero zero-product pairs are counted by Z_times and nonzero cube-zero elements by Z_3. Since n is squarefree Z_3=0. CRT counts all zero-product pairs including both axes as product_{j}(2F_j-1). Thus
Delta(n)=2[product_j(2F_j-1)-2n+1]
        =4 sum_{S subset J, |S|>=2}(2^(|S|-1)-1) 2^(sum_{j in S}2^j).
The first equality also follows by summing row zero-divisor degrees, removing the two zero axes with common origin. The second is ordinary product expansion, with singleton and constant coefficients cancelling.

Let i<j be the two least chosen indices. Every coefficient in the sum is positive and odd, and the unique least subset weight is 2^i+2^j. Therefore:

1. v2(Delta)=2+2^i+2^j, **exactly**.
2. Delta is a power of two iff J has exactly two elements. For two it is that minimal term; for three or more, further positive terms give a strictly larger integer with the same valuation.
3. A necessary condition for Delta to be a fourth power is i=1 (the first index 0 gives odd valuation, and i>=2 gives valuation 2 mod4). In the exactly-two-factor sector, **Delta is a fourth power iff i=1**. In particular Delta(5F_j)=[2^(1+2^(j-2))]^4, j>=2. At 85=5*17 the defect is 256=4^4. It is a square iff i>=1 in the exactly-two-factor sector. No classification of fourth powers with three or more factors is claimed.

## Matching the normalized prime coordinate

Define P=(2Delta+5)/3, which is the candidate prime for Delta=(3P-5)/2. The equality is arithmetic; it does not assert P prime. For every F_j j>=1, F_j=2 mod3 and 2F_j-1=0 mod3. Hence 2Delta+5=4 product(2F_j-1)-8n+9 is 0 mod3 iff 3 divides n. Thus P integral iff 0 in J. In that case P=7 mod8 (Delta divisible by32), and v2(3P-5)=4+2^j with j the second index. Delta is necessarily 2 mod3, so cannot be any even perfect power.

For exactly two factors with 3, P=(16F_j-11)/3. When j is even (j>=2), 2^j+4=2 mod6, giving 2^(2^j+4)+5=0 mod9, so P is a multiple of3, not prime. For odd j the numerator is 6 mod9 (exponent 0 mod6), so P is not divisible by3. For three or more factors with 3, product(2F_i-1)=0 mod9 while n is divisible by3 exactly once; then numerator is congruent to n mod9 and P is not divisible by3. This is an unconditional classification of the 3-obstruction only.

No assertion is made that infinitely many of the candidate P are prime, or that any additional Fermat numbers are prime.

## All current five-known-Fermat configurations
For the 26 non-singleton subsets of the five known prime Fermat numbers, exact product expansion and valuations agree; 667,168 literal product-table nonzero pair tests for n<=1000 independently check Delta. The 15 integral P candidates with their complete trial-division factorization:
|J|n|Delta|P|factorization|
|---|---:|---:|---:|---|
|0,1|15|32|23|23|
|0,2|51|128|87|3·29|
|0,1,2|255|1952|1303|1303|
|0,3|771|2048|1367|1367|
|0,1,3|3855|30752|20503|7·29·101|
|0,2,3|13107|116864|77911|17·4583|
|0,1,2,3|65535|1261472|840983|11·13·5881|
|0,4|196611|524288|349527|3·263·443|
|0,1,4|983055|7864352|5242903|5242903|
|0,2,4|3342387|29884544|19923031|17·419·2797|
|0,1,2,4|16711935|322439072|214959383|67·1367·2347|
|0,3,4|50529027|470288384|313525591|271·337·3433|
|0,1,3,4|252645135|5041059872|3360706583|13·258515891|
|0,2,3,4|858993459|18753374336|12502249559|7207·1734737|
|0,1,2,3,4|4294967295|182524264352|121682842903|1427·85271789|
Only 23,1303,1367,5242903 are prime in this finite bank (integer trial division through the square root). This finite classification does not extend to unknown primes by default.

## Cross-connections

- [Reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) compares product and sum while retaining the operands; the coefficients 4(2^(|S|-1)-1) isolate subset interactions.
- [Cyclic spectral 3/5 Fermat rigidity](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md) is a prime-order graph statement, not a property of the composite defect.
- [One-unit Smith carries](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005): the subset expansion identifies the first surviving 2-adic layer without calculating the entire product table.

Ramanujan's Pell ±3 extension uses 24 times a product of adjacent Pell factors; the exact even/odd valuations here are a separate square/fourth-power seam. Gauss's golden periodic residue core has S(13)=85=5*17; this shared 85 is an arithmetic echo, not an implication between automata and Fermat primes. The user’s 32-coincidence is now an exact two-factor layer theorem.
