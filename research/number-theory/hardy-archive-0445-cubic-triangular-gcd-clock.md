# Vertex-plus-triangle sequence: exact 36-phase gcd clock

Source [S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a). Let a(n)=n+binom(n,3)=n(n²−3n+8)/6, T_n=n(n+1)/2.

The precise identity is

6 gcd(a(n),T_n)/n = gcd(n²−3n+8,3(n+1),36).

Indeed scaling the gcd by six and extracting n gives gcd(n²−3n+8,3(n+1)). Multiply the first polynomial by three and subtract 3(n+1)(n−4) to obtain 36; thus the gcd divides 36 and can be computed entirely modulo 36. The formula is exact for every positive n. Its actual least positive period is 36 (check proper divisors of 36 in the explicit table; gcd at residue 23 equals 36 and occurs only there). Numerator clock values for residues 0..35:
1, 6, 3, 4, 3, 18, 1, 12, 3, 2, 3, 12, 1, 6, 9, 4, 3, 6, 1, 12, 3, 2, 3, 36, 1, 6, 3, 4, 3, 6, 1, 12, 9, 2, 3, 12.

The largest normalized overlap gcd(a,T)/n is 6, attained at n=23 mod36. This is the literal arithmetic correction to the apparent isolated peaks at n=5 or7. Verified every n=1..10,000 directly against the Euclidean gcd.

## Close both divisibility claims

T_n divides a(n) iff n=1 or5. Since a/T=(n−4)/3+4/(n+1), integrality forces n+1|12. Checking n=1,2,3,5,11 gives exactly 1 and5. Equality a(n)=T_n also forces (n−1)(n−5)=0. The small equalities at n=1 and n=5 are distinct, so the latter is the only nontrivial positive coincidence. The inequality a(n)>binom(n,2) is exact because the difference is n((n−3)²+2)/6>0.

Fibonacci divisibility is also all-order: F_n|a(n) only n=1,2,3,5. At n=15, F_15=610>470=a(15). For n>=15, 3a(n)−2a(n+1)=(n³−9n²+14n−12)/6>0, while F_(n+1)/F_n>=3/2 for n>=3 (holds at n=3 and preserved in the alternating interval [3/2,2]). Hence F_n>a(n)>0 forever after n=15. Direct check at 1..14 closes the finite remainder, including the near miss F_14=377 versus a(14)=378.

The exact modular clock contrasts with [Pascal aperiodicity](https://github.com/eliottcassidy2000/each-problem/commit/19ba28c934cea87f1bfa46f0e36f6a8a07f2a5e1). There is a real difference between a fixed polynomial resultant (here 36) and digit carries whose addresses grow. [Cauchy's Pell index gcd](https://github.com/eliottcassidy2000/each-problem/commit/67aedc82f894332c39f15fc9be5baaadffc0b46f) is another exact gcd rail, with a different recurrence. The maximal n=5 Hamilton coincidence remains a finite numerical echo, not an extremal theorem at larger n.
