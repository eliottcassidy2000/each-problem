# Large-owner pair geometry: gap injection and ternary exclusion

Status: unconditional residual-bank structure, extending the high-prime matching theorem d35fcda8ffe24d324f2dca9c438314f45b0daf17 and Euler's named root-sign restriction. No prime-plus-square proof.

For N=3 mod8, N>=43, consider the high-owner matching on candidates q_a=(N-a²)/2 after deleting composite candidates with least prime <=sqrt(N)/2. Each edge has center p prime and half-gap d positive even, roots p-d,p+d, and sqrt(N)/2<p<sqrt(N/3). Both q_a have prime factors p and t with p<=t<2p. Hence

    p | N-d²,
    N-d² >= 3p²+2pd.

**1. Every edge has a distinct half-gap d.** If two distinct centers p<q gave the same d, then pq divides M=N-d². Since pq>N/4 and M<N, the positive integer M/(pq) is <4. It is odd (N odd, d even, p,q odd), so equals 1 or 3. But the edge at q requires M>=3q²+2qd>3pq, a contradiction. Thus the map edge -> d is injective. This is an exact no-repeat property for the displacement labels, stronger than the ordinary disjoint matching on root labels. It uses positivity and the least-prime size restriction, not merely equal quadratic residues.

Moreover N>=2p²+(p+d)² gives d<=sqrt(N-2p²)-p <(1/sqrt(2)-1/2)sqrt(N). Consequently the number of edges is at most the number of positive even integers in that interval, and also at most the appropriate prime-center count from the previous result.

**2. If N=1 mod3, there are no edges at all.** Since p>sqrt(N)/2>3, both high-owned candidate values are coprime to 3. For N=1 mod3, q_a coprime to 3 forces a=0 mod3. Both roots on a matching edge are therefore divisible by 3, contradicting their sum 2p. Thus this entire progression has an edgeless residual overlap graph, every composite owner private. The graph polynomial is (1+z)^V regardless of how many private composites remain.

**3. If N=0 mod3, every edge has d=0 mod3.** Here q_a coprime to 3 forces a nonzero mod3. Both p-d and p+d must be nonzero mod3, and p is a unit, so d=0 mod3. Combining with parity, each edge has a unique positive half-gap divisible by 6. The interval bound becomes the count of multiples of 6 below (1/sqrt(2)-1/2)sqrt(N).

Sharper positive sieve sufficient criterion: on N=1 mod3, one needs only |S|>|P1| in the previous large-owner bound; on N=0 mod3 cap the extra paired owners by the lesser of |P2| and the count of eligible multiples of 6. Nothing here gives the requisite residual count. For all three progressions, the cofactor primes t remain literal constraints.

Exact replay prescription: for each N, select residual q_a>1 with smallest prime factor equal to q_a or >sqrt(N)/2. Group the composites by smallest prime factor; on each two-root group record the center and the half-gap. The three assertions can be tested by integer comparisons 4p²>N, 3q_a>0, etc., without floating square roots.

Archive connections: [named Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [crossed CRT masks](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The owner center divides a physical resultant; a second center would exceed the entire cofactor budget. The ternary obstruction explains why a graph-only statistic can be especially uninformative in one of the three arithmetic strata.
