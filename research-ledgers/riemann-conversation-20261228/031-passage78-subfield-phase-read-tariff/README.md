# Convo 31/87 · Passage 78: the 63/64 phase is an exact all-degree subfield read tariff

Source passage 78, lines 42228–43025, SHA256 350925e8a22def26bb4f1421159d5cbdd9c6c05788a8ce11d95f8c59544611c9, read in full. Focus: binary field tower, proper subfield products, Zsigmondy prime versus prime-power novelty, 7/21/63, norm-one Fermat circles, and distinction between a numeric invariant and a physical observer.

## The full norm bank and its exact kernel

Let G=F_(2^n)^*, M=2^n-1, n>=2, and for d|n write m_d=2^d-1. For a family D of proper subfield degrees, put L=lcm_(d in D)m_d (empty lcm=1), K=M/L. Fix a generator gamma of G. The norm maps gamma^x to (gamma^(M/m_d))^x; thus the actual norm report is the simultaneous congruence of x modulo m_d. Its image consists of exactly the pairwise compatible residues (CRT), has size L, and each fiber has size K. Its kernel is the unique subgroup of order K. The product H of all observed subfield multiplicative groups is the subgroup of order L.

For the full bank of every proper subfield,

K=Phi_n(2).

Indeed it suffices to use maximal divisors n/p for distinct primes p|n. For any finite set of positive integers, the lcm is the alternating product over nonempty subsets of their gcd: at each prime's valuation this is just inclusion-exclusion of the nested level sets of the valuation. Also gcd(2^a-1,2^b-1)=2^gcd(a,b)-1. Thus the numerator M and the remaining alternating factors are exactly the Mobius product defining Phi_n(2). This explains the source's 63/64: for n=6 the two proper maximal norm targets have sizes 3 and 7, L=21, K=3.

The cyclic exact sequence 1->C_K->G->C_L->1 admits a group-homomorphic section iff gcd(K,L)=1. If not, the subgroup of order L misses part of the report: its restriction to the norm bank has kernel gcd(K,L). This is not equivalent to saying there are no compatible norm values (all compatible values are attained).

## Optimal extra physical homomorphism alphabet

Suppose the entire observed norm bank is known; what is the smallest number of possible raw values of one additional group-homomorphic read required to recover the original G element? More generally, what is the least product of raw alphabet cardinalities of any finite extra family of homomorphisms?

The exact answer is

T = product_(p|K) p^v_p(M).

An arbitrary supplemental label, allowed to depend on the given norm report, needs only K labels, which is attainable by choosing an arbitrary representative of each coset and recording the position. The homomorphism tariff T is potentially strictly higher.

Proof: an extra family together with the norm bank must be injective on its kernel C_K. For every p|K the unique order-p line must survive in some extra read. A homomorphism from a cyclic p^e group nonzero on its order-p line is injective on the whole p^e group: any nontrivial kernel contains that line. Thus the product of alphabet sizes has p-adic valuation at least v_p(M). Multiply over primes of K. For equality use the single power map g->g^(M/T), image order T. Since gcd(M/T,K)=1, it is injective on C_K. It follows in particular that splitting of the norm sequence is equivalent to T=K. The cost is on actual raw homomorphic output range, not the conditional entropy after observing a norm report.

At n=6, K=3 but T=9. An order-three quotient read cannot distinguish the last ternary phase because its map kills the order-three subgroup inside C_63. A read into an order-nine cyclic alphabet suffices. This is an exact distinction between C_9 and C_3 x C_3, independent of any representation choices.

## All repeated-prime obstructions and their prices

For odd prime p let s=ord_p(2), and b=v_p(2^s-1)>=1. Then v_p(2^d-1)=0 if s does not divide d, and b+v_p(d/s) otherwise by LTE. Examine the cyclotomic Mobius formula for n=s k (or zero if s does not divide n):

v_p(Phi_n(2)) = sum_(e|k) mu(k/e) [b+v_p(e)].

For k=1 this is b, so p is primitive at n. For k>1 the constant b cancels. Writing v_p(e)=sum_(j>=1) 1[p^j|e] in the divisor convolution shows that the remaining sum is 1 when k is a positive power of p and zero otherwise. Consequently a prime shared between K and L exists exactly when n=s p^a, a>=1. It is then the largest prime factor of n, since s divides p-1. At most one such prime exists. Its exponent in K is one, its exponent in M is b+a, and its excess read tariff T/K=p^(b+a-1). All primitive primes of Phi_n(2) occur only in K, so they cause no extra tariff.

For the full bank the precise non-split criterion is accordingly

n=ord_P(2) P^a,

where P is the largest prime factor of n and a>=1. This includes n=6,18,54,... for P=3, and n=20,100,... for P=5. At n a power of two there is no such obstruction; the new Fermat norm-one subgroup and the earlier binary tower are complementary factors. This does not force the new Fermat factor to be prime.

## An essential proper-subfield bank, without Zsigmondy

Each degree d>1 admits an odd prime power p^e with ord_(p^e)(2)=d, a weaker but exception-free primitive-address statement. For d>1, Phi_d(2)>1 because each complex primitive dth root z satisfies |2-z|>1. Choose any prime divisor p. If its order modulo p is d, e=1 suffices. Otherwise the valuation formula above implies d=s p^a, and taking e=b+a makes the order exactly d by LTE.

Therefore a nontrivial d-subfield norm is recoverable from a family of other whole subfield norm reports iff d divides at least one of their degrees. The forward direction follows by the prime-power witness: if no observed degree is divisible by d, its modulus p^e divides none of the other moduli, nor their lcm, so the congruence modulo m_d cannot be read. The reverse direction is norm transitivity. More explicitly for each such witness, 2^f-1 divisible by p^e iff d|f.

Hence the minimum full norm bank on proper subfields of composite degree n consists of every maximal proper degree n/p, p distinct prime dividing n; these are pairwise incomparable. At prime degree n the only proper field F_2 has trivial multiplicative group and no nontrivial read is needed. In particular at degree 6 the 3 and 7 norm targets are both essential, but the missing nine-phase cannot be repaired by an extra proper-subfield norm. The generalized primitive address is deliberately a prime **power**, so it does not resolve primitive-prime size bounds or Fermat compositeness.

## Exact replay

Verified for every n=2,...,64 using integer divisor arithmetic, cyclotomic evaluation, prime factorization of 2^n-1, gcd and lcm. All 63 equalities K=Phi_n(2), 63 read-map coprimality tests, and 84 nontrivial maximal-field essentiality checks pass. All non-split rungs in this range:

|n|K|T|T/K|
|--:|--:|--:|--:|
|6|3|9|3|
|18|57|513|9|
|20|205|1025|5|
|21|2359|16513|7|
|54|261633|7064091|27|

## Crosswalk and boundary of conclusion

- [Cyclotomic agreement comparator](https://github.com/eliottcassidy2000/abstract-structures/commit/811aabc755f03ed2c6849ad5348ee71bcd812477): visible Fourier support and physical comparator rank are separate objects; here the proper-degree norm view leaves a cyclic kernel, and raw homomorphism range is a separate cost from kernel size.
- [63-weight Keller carrier and 64 axes](https://github.com/eliottcassidy2000/numerology/commit/9977322fda364f5a53df4bd35c31b0e8d2e74c2a): the same 63/64 boundary is a different geometric count involving characteristic 61 and 125 generic sheets. The binary degree-six norm result does not identify those sheets.
- [Intermediate-field norm margins](https://github.com/eliottcassidy2000/translations/commit/36f5fdb11f6b0fbfa4e5b9cc43f450dc8620dbff): compatible norm targets at the first digit are CRT; the present result computes the exact remaining joint kernel and the minimal supplementary multiplicative alphabet. No claim is made about their later trace-digit cost.
- [Peer Chan-Pak exceptional odd-cycle atom bank](https://github.com/eliottcassidy2000/each-problem/commit/44c5db54556cd0a9bae35d3642b70ef8860842a8) independently realizes 49,63,343 as odd-cycle packing certificates. The present F64 read explains the 7->21->63 phase step literally in a finite group, but does not transport it to a tournament insertion. The next interesting question is a constrained transfer whose order-three read vanishes and whose order-nine read is nontrivial, not another coincidence of the three integers.

No proof of Chan-Pak, Collatz, the four exponentials conjecture, or the five-Fermat-primes assertion is claimed. The all-degree homomorphic read theorem is unconditional.
