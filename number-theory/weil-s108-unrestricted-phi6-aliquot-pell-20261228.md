# S108: unrestricted cyclotomic aliquot return is a consecutive Pell-prime pair problem

Chronological transfer 476. The [pinned S108 arithmetic observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/README.md) proves that, on the prime-power locus, s(x²−x+1)=3x holds only at x=19. Removing the prime-power restriction changes the answer.

## Theorem
Let x>1 be integral, N=x²−x+1 and s(N) its sum of proper divisors. Define a₁=1, a₂=7, a_{j+2}=7a_{j+1}−a_j+1. Then
s(N)=3x iff either x=19, or for some j≥1, a_j and a_{j+1} are both prime and
x=(a_j+a_{j+1}+1)/3=(2L_{4j}+1)/5.
Here L is the Lucas sequence L₀=2,L₁=1. In the second case N=a_j a_{j+1}, a pair of distinct primes. In particular the next hit after 19 is x=883, where N=337·2311=778807 and s(N)=2649. The problem of infinitely many such returns is exactly infinitely many consecutive prime pairs in the displayed recurrence, not the classical twin-prime conjecture.

## Proof
If p is the least prime divisor of N, N/p is one proper divisor and s(N)=3x implies p≥N/(3x). If Ω(N)≥3 then p³≤N, so N²≤27x³. But N²/x³=x−2+3/x−2/x²+1/x³>x−2≥27 for x≥29. Thus for x≥29, Ω(N)≤2. Prime N gives s=1; N=p² gives p+1=3x, impossible since (3x−1)²>N. The remaining case N=pq, p<q odd primes, implies p+q=3x−1, pq=N. Hence x odd, and Δ²=(q−p)²=5x²−2x−3. Put X=(5x−1)/2,Y=Δ/2. The equation becomes X²−5Y²=4, with X,Y positive integers.

The positive Pell solutions are X=L_{2k}, Y=F_{2k}. Elementary descent: same parity follows modulo 4; multiply X+Y√5 by (3−√5)/2, giving integers X'=(3X−5Y)/2>0,Y'=(3Y−X)/2≥0 with Y'<Y for Y≥1 (since √5<X/Y≤3). Iterate to Y=0,X=2 then reverse. Lucas numbers modulo 5 at even indices alternate 2,3 (period 4), and X=(5x−1)/2 implies X≡2 mod5. Consequently k is even, write 2k=4j. Recover the two primes as
p=(3L_{4j}−1)/5−F_{4j}=(2L_{4j−2}−1)/5,
q=(3L_{4j}−1)/5+F_{4j}=(2L_{4j+2}−1)/5.
The Lucas four-step recurrence L_{t+8}=7L_{t+4}−L_t gives exactly the a recursion. Conversely, the Pell formulas force the required sum and product; if both are prime, their proper divisor sum is 1+p+q=3x. For 2≤x≤28 direct division verifies only x=19. In order x=2,…,28 the proper-divisor sums are
1,1,1,11,1,1,23,1,21,41,27,1,65,1,1,175,1,57,131,1,1,225,87,1,373,57,1.
The first a values are 1,7,49,337,2311,15841,108577,744199,5100817. The first prime pair is 337,2311: trial division up to 18 and 48 respectively establishes primality. Therefore x=883 and N=778807; 337+2311+1=2649.

## Crosswalk
- [S108 shared-prime arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/arithmetic/ARITHMETIC.md): the prime-power guard is essential for uniqueness.
- [S108 historical covering boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/history/COVERING_BOUNDARY.md): 19 is a hinge between a prime cube and the Pell bank (7,49).
- [S108 named update reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/operations/OPERATIONS_AND_OBSERVERS.md): exact aliquot values, unlike squareclass parity, select the arithmetic relation.
- [Peer's shifted Pell return](https://github.com/eliottcassidy2000/each-problem/commit/d3e1bdf575d3a62db2e9e9458014bff763b7b174) similarly needs its actual integer constraint; [Fermat/Eisenstein norm mismatch](https://github.com/eliottcassidy2000/each-problem/commit/6431c1488706d53b06eced9b8efda99c4f1f5c61) does not itself impose prime-pair realization.

This is a full unrestricted classification conditional only on a literal prime predicate in the recurrence. It proves the original uniqueness extends to all prime powers by elementary means, refutes uniqueness without the guard, and reduces infinitude to an explicit simultaneous primality problem. It does not prove that infinitude or any major conjecture.
