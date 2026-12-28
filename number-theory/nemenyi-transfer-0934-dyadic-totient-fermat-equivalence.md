# Transfer 934 — the 8-slot wheel extends to an exact Fermat-totient census

Source [opus:2026-03-16:S90bi](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b), primorial 30 with φ(30)=8. Rather than inferring a topological periodicity, retain the actual integer totient.

**Theorem.** Let J={j≥0 : F_j=2^{2^j}+1 is prime}. For each k≥0 there is at most ONE odd positive integer m with φ(m)=2^k; it exists iff every set-bit index of k belongs to J, and then m is precisely the product of the F_j at those indices. If b(k) is this existence indicator, the total number t(k) of positive integers n with φ(n)=2^k is
 t(k)=Σ_{i=0}^k b(i)+b(k).
Consequently the conjecture that there are exactly the five Fermat primes F_0,...,F_4 is equivalent to either of:
 (i) the odd dyadic-totient spectrum is **exactly** k=0,...,31;
 (ii) t(k)=32 for every k≥32.
Under the conjecture the full census is t(k)=k+2 for 0≤k≤31, and 32 thereafter. No conjecture about undiscovered Fermat primes is assumed in the equivalence.

Proof. By unique factorization and φ(p^e)=p^{e−1}(p−1), an odd prime dividing a number with dyadic φ must occur to exponent one and must satisfy p−1=2^a. If a has an odd divisor >1 then 2^a+1 has the corresponding nontrivial geometric factor, so a=2^j. Conversely products of distinct such primes have φ=2^{Σ2^j}; binary expansion gives exactly the stated criterion and uniqueness. An even factor 2^e with e=0,1 has φ=1 (two choices), whereas e≥2 has φ=2^{e−1} (one for each positive exponent difference). Hence t(k)=2b(k)+Σ_{i<k}b(i). The five known Fermat primes give all b(k)=1 through 31 (their primality can be checked directly by trial division). If there are no further ones, all later b=0, and t=32. Conversely any further prime F_j gives b(2^j)=1 (j≥5), hence t(2^j)≥34, contradicting (ii). Formula (i) is immediate.

Example φ=8 (k=3): m=F_0F_1=15, and all solutions are 15,30,20,24,16 (as m runs through 15,5,3,1 and the corresponding allowed 2-factor). The eight slots are actual unit residues but their group law is an additional invariant: U(24) is elementary C2³ whereas U(30) is C4×C2. Thus the geometric distinction requires another register.

This is an exact conditional reformulation of the open exactly-five Fermat problem as eventual constancy of the number of dyadic-totient preimages. It does not prove either equivalent condition.