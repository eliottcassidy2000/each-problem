# Burnside divisor clock: first collision of the prime-only register

Source: [S257](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2). It identifies odd-cycle permutations as fixed-point contributors and gives the correct pair-orbit exponent, but the archived prime increment and two small polynomials are incorrect. The exact recurrence must keep composite divisor slots.

Let lambda=(c_1,...,c_k) be an odd partition of n. Define a_d=#{i:d divides c_i} for odd d, including a_1=k. The number of unordered-pair orbits of an odd permutation of type lambda is
`E(lambda)=(n-k)/2 + sum_{i<j} gcd(c_i,c_j)=(n-k)/2 + sum_d phi(d) binom(a_d,2)`.
The first expression counts edges within a cycle and between cycles, and the second follows from sum_{d|g} phi(d)=g. An odd order permutation cannot reverse any pair on its return, so each orbit supplies one free bit. An even cycle permutation cannot fix a tournament because antipodal pairs are reversed by its half-turn.

Appending a cycle of any odd length q yields
`Delta_q=(q-1)/2 + sum_{d|q} phi(d) a_d`.
For prime p this is (p−1)/2+k+(p−1)a_p, not the archived coefficient p−2. The single appended prime only checks one prime-divisibility count. Appending a composite reads potentially new independent slots.

## Sharp witness at n=38

The two partitions (1,1,15,21) and (3,3,7,25) have n=38, k=4, E=25, and every prime count a_p equal: a_3=2,a_5=a_7=1, all others zero. The proper-composite slots differ at d=15,21,25. Therefore appending any sequence of prime cycles, and any singleton cycles, gives identical exponent trajectories for the two partitions: each such update reads only k and the corresponding a_p, and updates these counts in exactly the same way. Nevertheless appending q=15 gives exponent increments 27 and 19, respectively. This is not merely a difference of prime factors of two cycles, but a collision even after retaining n, number of cycles, original exponent, and every prime count.

Exhaust all nondecreasing positive odd partitions of each n=1,...,38, computing the tuple (k,E,a_3,a_5,...,a_37). Of 6601 total partitions there is exactly one collision, the pair just displayed, so 38 is the first such order. Replay pseudocode: recurse on remaining total r and minimum next odd part ell; append c in ell,ell+2,...,r; add (c−1)/2+sum_{old b}gcd(b,c) to E; at r=0 hash the tuple and check duplicates. The actual witness itself is independent of enumeration.

## Complete future observable and recurrence

For the task of predicting exponents under arbitrary future odd-cycle additions, all a_d are jointly sufficient. They are also uniquely recoverable from the full bank of single-append exponent increments: define B(q)=Delta_q−(q−1)/2, then B(q)=sum_{d|q}phi(d)a_d and Möbius inversion gives a_q= [sum_{d|q}mu(q/d) B(d)]/phi(q). All d up to n suffice (a_d=0 above n), and the multiplicities themselves are recovered by downward inversion a_d=sum_{multiples c of d}m_c. Thus no nontrivial quotient of cycle types can preserve every future odd-append exponent trajectory, although the prime-only trajectories have the genuine collision above.

Let z_lambda=product_c c^{m_c}m_c!, and F_n(x)=sum_{odd lambda of n} x^{E(lambda)}/z_lambda. The Burnside polynomial in S257 is P_n=n!F_n; V_n=F_n(2). An exact marked recurrence is obtained from
`n F_n(x)=sum_{q odd<=n} sum_{odd lambda of n-q} x^{E(lambda)+Delta_q(lambda)}/z_lambda`.
Indeed for any final odd type, multiplying its weight by q m_q is exactly its predecessor weight after removing one q-cycle. Summing q m_q=n proves the recurrence. It is not a scalar convolution of the unmarked F_{n-q}; the remaining lambda's divisor bank is what prices Delta.

Corrected small polynomials: P_5=x^10+20x^4+24x^2; P_7=x^21+70x^11+280x^7+504x^5+720x^3. These follow by enumerating odd partitions and using n!/z_lambda. The archived P3,P4,P6 match. Heterogeneous gcd coupling, rather than independent Euler factors, is the actual shared-cycle mechanism.

## Archive lenses

* [Equidecomposability versus equinumerosity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-984-from-opus-2026-06-03-opus-s599v-equidecomposabilit.md): equal aggregate E does not identify the decomposition, here even the prime frequency histogram cannot.
* [Two-band exact transport](https://github.com/eliottcassidy2000/math/commit/401f8115975f923e2564df97aa1852c87b514ee9): transport along a frozen arithmetic ray is exact; a different allowed operation may see a previously invisible mark. The prime-only clock is exact for prime additions but composite additions escape that ray.
* [Sine reflection cancellation](https://github.com/eliottcassidy2000/math/commit/31b731b57e0956b5ce3693a7d7b9f284ad6f4760): vanishing one signed channel does not remove the diagonal data. Equality of prime states does not imply equality of composite slots.
* Peer [signed Burnside tail estimates](https://github.com/eliottcassidy2000/proven-conjectures/commit/1dfbebab6d275792a3940faaeda5b6161bd82c9d) retain specific short permutation types in asymptotics. Here all-divisor recovery gives a complete deterministic append register. Atlas divisor symmetry/unit quotient and clock versus cokernel motivate independent primitive coordinates.

No equivalence to the odd-cycle packing polynomial of a fixed tournament is claimed, nor a new proof of Chan–Pak or Gilbreath.
