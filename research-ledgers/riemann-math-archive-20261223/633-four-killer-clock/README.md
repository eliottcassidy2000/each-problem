# Transfer 633/5047: sharp four-killer survival on the dilated level-13 clock

Source [klein-S316 / THM-1014](https://github.com/eliottcassidy2000/math/commit/7518a3ef102cac45e46d09eb935d2f3d27808315) resolves the dilated full AP plus one killer, but leaves the multi-killer proper-core case at a census and an interval-tail estimate. We prove a complementary exact finite cyclic carrier theorem for arbitrary dilations, with a sharp four-versus-five cutoff. It needs neither compactness nor a bound on the physical speed of an extra.

**Theorem.** Let d>=1, Q=13d, P any nonempty subset of {1,...,12}, and K a set of at most four extra positive integers. If no k in K is divisible by Q, then
    M(dP union K) >= 1/13.
In fact there exists an integer b with 13 not dividing b such that d<=k b mod Q<=12d for every k. At t=b/Q all members of dP have distance >=1/13 since 13 is prime. If some extra is a multiple of Q this particular clock is impossible (but actual good times may exist elsewhere). Five extras can kill the whole clock even with no such multiple, and even on a primitive compact covering 13-speed board.

## 1. Unit-order bank, all orders analytically reduced
Write L=Q/gcd(k,Q), the order of k modulo Q; then k*b/Q has denominator L with a unit numerator times b. If b is sampled uniformly from units modulo Q, its reduction modulo every L|Q is uniform on units. A bad killer probability is exactly
    p(L)=2 #{1<=j<L/13: gcd(j,L)=1}/phi(L).
For L=2..13 it is zero. For every L>=2 it is at most 1/3, with equality ONLY at L=14,18. Outside those two it is <=1/4, with equality ONLY at L=15,16,20,24,30,40.

Proof of the complete probability bank. By Möbius inversion the number of reduced residues in the strict initial interval differs from phi(L)/13 by at most 2^omega(L), so p<=2/13+2^(omega+1)/phi(L). If phi(L)/2^omega(L)>=21 this is <1/4. Otherwise factor that quotient into p^(e-1)(p-1)/2 at prime powers. The 2-factor is at least 1/2, all odd factors >=1. Hence at most three distinct primes >=5 can occur, since the smallest four such factors have product 2*3*5*6>42. There are at most five distinct primes in total. The factor L/(phi(L)/2^omega(L))=product 2p/(p-1) is then at most the product for 2,3,5,7,11, namely 154. Consequently L<3234. Enumerating the entire finite bank by integer gcd and strict inequality 13 min(j,L-j)<L gives exactly the eight exceptional order values above. This is not sampling a height range.

## 2. Four-killer clock proof
Order 1 is excluded by hypothesis.

Case A: no L=14 or 18. Unit b has total bad probability at most r/4<=1. If strict, a witness exists. Equality requires four extras all of orders in {15,16,20,24,30,40}. In that case use b=10. Every reduced order L/gcd(L,10) is between 2 and 13, and the reduced numerator is a unit; hence every extra is good. Also 13 does not divide 10.

Case B: some L=14 or 18, no L=2. Use b=2u with u sampled uniformly from units of Q. All transformed orders L'=L/gcd(L,2) remain >=2. Every original exceptional order becomes 7 or 9, which is always good for unit u; so at most three other killers need attention. Their unit bad probabilities are <=1/3. If the sum is strict, success. Equality requires three remaining transformed orders each 14 or 18. If both orders occur, two bad events intersect on the units of Q by CRT: their prescribed bad unit residues modulo 14 and modulo 18 are odd, compatible modulo gcd=2. Consequently the union has measure strictly less than its sum. If all three transformed orders coincide, instead set u=2 (b=4). Their new orders are 7 or 9, and the already good transformed orders 7 or 9 remain good since 2 is a unit there. Thus this covers both same-order and mixed-order equality cases.

Case C: some L=2. Condition b to be odd and not divisible by 13; then all order-2 killers are good. Every remaining L>=3 has bad probability <=1/3, with equality possible only at L=3:
- L odd and 13 not dividing L: uniform residues, probability (2 ceil(L/13)-1)/L. It equals 1/3 at L=3, is 1/5 at L=5, and is <1/3 for L>=7 by 2/13+1/L.
- L odd and 13 dividing L: write L=13s. Only residues nonzero mod13 remain, denominator 12s; the bad count <=2(s-1), giving <1/6.
- L even and 13 not dividing L: odd residues only. There is no bad residue at L<=13. For L>=14 the count of positive odd residues <L/13 is <=L/26+1/2; doubling and dividing by L/2 gives <=2/13+2/L<1/3.
- L even and 13 dividing L: odd residues nonzero mod13, denominator 6L/13; the same numerator bound L/13+1 gives <=1/6+13/(6L)<=1/4 because L>=26.

These distributions follow from uniform reductions modulo the indicated divisors and CRT for coprime side conditions, and multiplication by unit numerator preserves both residue restrictions. At most three killers remain, so the union is strict unless all three have L=3; their bad events are identical (3 divides b), so again strict. This exhausts all cases and proves the theorem.

## 3. Sharp obstruction at five, without an actual runner failure
Take d=14, Q=182 and K={91,78,13,65,39}. Their orders are 2,7,14,14,14. Every even b is blocked by order 2, every b divisible by 7 is blocked by order 7, and every other odd b is a unit modulo 14. The three order-14 killer numerators 1,5,3 hit the bad residues ±1 on the three respective unit pairs ±1,±3,±5. Hence every b is blocked: the named 13-clock has no survivor. All five killers are nonzero mod182, establishing sharpness of the universal four-killer claim.

For a concrete compact primitive covering board choose P={1,2,3,4,5,6,9,11}. Then dP union K has 13 distinct speeds, gcd 1, and a multiple of every integer 2..14; the two largest speeds are 154 and 126, ratio 11/9. Nevertheless t=1/49 has all distances >=1/7 (direct residue test), so this is strictly NOT a counterexample to the compact floor or LRC. It is exactly a failure of the named level-13 clock. The remaining proper-core obstruction with 1..4 extras therefore requires an actual Q-multiple, not merely small killers.

## Replay and connections
Run python r633grid.py. Complete 3,233-order unit probability bank, 616,125 exhaustive antipodal residue chart intersections for d<=8 and 1..4 extra classes, 1,200 wide random controls, and the explicit five-killer counterchart. The order probability proof and three cases certify all d.
- [S116d Cayley rapidity ratio](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed): the ratio tracks two quantities separately. Here phi(L)/2^omega(L) is the exact normalized size governing a counting error; the molecular analogy is not a chemical claim.
- [S25 Stern-Brocot denominator blindness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27140-L27151): its denominator bound exposes when a finite census has missed the real domain. Our factor bound limits the *entire* exceptional order bank rather than treating shallow enumeration as proof.
- [S116l6 symmetric versus intrinsic](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0): negating a residue leaves the antipodal scalar unchanged, but the named phase classes retain the intrinsic obstruction; three unit pairs plus two nonunit classes are needed in the sharp five-killer witness.
- [Peer's composite root/field distinction](https://github.com/eliottcassidy2000/each-problem/commit/da42a0a9b659349be5a6f36e2da2bff30e9e7d17) separates unit-regular values from the entire ring. Our successful repair may require nonunits of the clock, even though the base 13 residue is nonzero.

Next: actual Q-multiple extras in the compact proper-core case; the five-killer obstruction suggests a perturbation off the clock rather than a stronger unit-only bound. No unrestricted compact-floor or LRC proof.
