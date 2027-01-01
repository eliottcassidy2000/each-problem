# Signed Euler divisors form a Sidon set; one aggregate restores the private count

Let N≥11 be 3 mod 8. Use positive odd a with P_a=(N−a²)/2>1. These are odd numbers. There are two different observation models here, not to be conflated with the [shared-owner graph](https://github.com/eliottcassidy2000/each-problem/commit/4eb25bba9a78c3460fff0b0b0b6fc9b7160ce140).

## 1. An exact signed product restriction at fixed N

First require gcd(a,N)=1. For each prime ℓ dividing P_a, record its multiplicity at the label (ℓ,a mod ℓ), rather than merely at ℓ. There are at most two labels above any prime, interchanged by negation. Write V_a for this vector. Then

    V_a + V_b = V_c + V_d    implies    {a,b} = {c,d} as multisets.

In particular a signed graph with vertices the prime-root labels and edges the two labels of semiprime candidates has no simple four-cycle. Indeed opposite edges would give identical pair sums. This works also far below the matching cutoff. The full signed polynomial F=∑ u_a Z^(V_a), with nonnegative weights, satisfies the exact fourth moment

    CT F(Z)^2 F(1/Z)^2 = 2(∑ u_a²)² − ∑ u_a⁴.

This is a restriction on simultaneous divisors, not a primality test. It applies to squarefree candidates with any bounded number of factors if the coprimality filter is retained. In a bank of odd roots a≤W, the number lost to a common divisor with N among candidates with least factor ≥z is ≤ω(N)(W/z+1), by summing over ℓ|N, ℓ≥z. In particular this is negligible compared to W/log²N if W and z both grow as positive powers of N.

**Proof.** Write R=Z[√N], even when N has square factors. Define A=(a+√N)(b+√N)/2 and B similarly from c,d. Both lie in R and have equal positive odd norm U=P_a P_b=P_c P_d. We show A/B is in R without assuming unique factorization.

Fix ℓ^E exactly dividing U. Then ℓ does not divide 2N. Lift the two roots of N modulo ℓ to opposite roots ±r modulo ℓ^E by successive linear lifting (derivative a unit). At √N=r, the valuation of a+√N truncated at E is v_ℓ(P_a) if a≡−r mod ℓ, zero otherwise, because its conjugate is a unit in the first case. The same holds for all factors. The hypothesis gives equal counts for A and B at each of the two signs. Consequently A times the conjugate of B vanishes modulo ℓ^E at both evaluations: the complementary valuations sum to E. As 2r is invertible, both integer coefficients vanish modulo ℓ^E. Repeat for every ℓ|U. This proves A/B=A conjugate(B)/U lies in R.

It has norm 1. But each positive real product before dividing by 2 lies strictly between N and 4N. Thus the quotient and its inverse lie between 1/4 and 4. Writing the quotient u+v√N, we get |2v√N|<4, forcing v=0. Hence A=B. Comparing coefficients gives the sum and product of the two roots, as required. More generally the same argument with equal-length products of h factors works whenever 2^h<2√N: the ratio has no denominator at two since every odd a+√N is (1+√N) times a unit locally at two (multiply by 1−√N and use v₂(1−N)=1). This forces literal product equality, not necessarily uniqueness of h-tuples for h>2.

The sign is essential. For N=323, P_15 P_9=49·121=77²=P_13². At 7 the roots 15 and 13 are opposite; at 11 the roots 9 and 13 are opposite. All three roots are coprime to N.

## 2. Recover the singleton contribution with a prime-indexed read

Now drop coprimality. Use the [high-owner matching](https://github.com/eliottcassidy2000/each-problem/commit/d35fcda8ffe24d324f2dca9c438314f45b0daf17). Remove candidates with a divisor prime p≤√N/2 and p²≤P_a. Let S denote the remaining set of roots (or its restriction to any named subwindow), V=|S| and E the number of paired high owners. Use a prime sieve through √N, not factorizations of the P_a. For each prime √N/2<p<√(N/2) count

    c_p = #{positive odd a in the window: a²≡N (mod p),
           a²≤N−2p², and (N−a²)/(2p) is in the prime sieve}.

There are at most two probes per prime: each residue has at most one odd lift below √N since 2p>√N. The cofactor is ≥p and <√N. A hit has no low owner; conversely a remaining composite has exactly one such p because it is pt with p≤t<2p both prime (a composite t would be ≥p²). This includes squares once, not twice. Equivalently test membership in S instead of cofactor primality once the low sieve is known. Hence C=∑ c_p is the remaining composite count and E=∑ binom(c_p,2). The number of private composite vertices is C−2E.

With z tracking selected vertices in independent sets of this matching and u marking selected **private composites**, the nonnegative polynomial is exactly

    (1+2z)^E (1+zu)^(C−2E) (1+z)^(V−C).

Thus one extra aggregate C beyond (V,E) suffices. This can be summed over translated windows by range addition at each admissible root, using the same cofactor bit for all windows. It needs actual arithmetic beyond graph overlap: it is another sieve, not a way to infer private owners for free. Proving C<V in every full window remains the missing prime-exit bound.
