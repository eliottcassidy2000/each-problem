# Factorial prime-square chains: a unitary-divisor compiler

Source: [S90ej](https://github.com/eliottcassidy2000/math/commit/d7cd3391b120c9a77f7cecf03e892f2cc5244baf) records 7²+120=13², 13²+120=17² and 1²+24=5², 5²+24=7². Available source is metadata only.

For k≥4 set N=k!/4. Distinct odd primes P<Q satisfy Q²−P²=k! iff x=(Q−P)/2, y=(Q+P)/2 are positive integers with xy=N, x<y, y−x and y+x prime. Since gcd(x,y) divides both P,Q, it is one; thus x,y are complementary unitary divisors of N. Conversely each such split giving two primes produces exactly one pair. The powers of the primes dividing N must be allocated whole to the two factors, and the 2-power must lie on one shore. Enumerate at most 2^(π(k)−1) unordered splits, instead of searching through integers as large as k!/4. Draw the directed edge y−x→y+x for each prime pair. A length-two path is precisely a three-prime square chain; each vertex has at most one successor and one predecessor since a positive square root is unique. This gives a finite exact compiler at each k, not a single finite cutoff in k.

For odd primes >3 the gap is necessarily divisible by 24; for three primes >5 it is also divisible by 5: if the step is nonzero modulo 5 then the three square residues form a 3-term AP of distinct residues, impossible inside {1,4}. Hence 120 is the first factorial gap that can support three primes all >5, and the exact compiler proves (7,13,17) is the only chain at k=5. Exact trial division through k=13 gave:
- k=4: 5→7; triples []
- k=5: 29→31, 13→17, 7→13; triples [[7,13,17]]
- k=6: 179→181, 31→41, 11→29; triples []
- k=7: 131→149, 43→83, 17→73; triples []
- k=8: 1433→1447, 283→347, 179→269, 97→223; triples []
- k=9: 12953→12967, 1039→1201; triples []
- k=10: 129593→129607, 36263→36313; triples []
- k=11: 36013→36563, 3259→7109; triples []
- k=12: 435181→435731, 68699→72101, 39709→45341; triples []
- k=13: 20217523→20217677, 5660653→5661203, 866933→870517; triples []

## Peer extension of the fixed-base cutoff, independently checked
If B≥2 is fixed, choose odd prime p not dividing B, t=ord_p B, c=v_p(B^t−1). For B^u−B^v=k! with u>v≥0 and k≥p, t|u−v and LTE forces u−v≥t p^{v_p(k!)−c}. The opposing upper bound log_B(k!+1) proves an effective cutoff by exponential domination, even replacing v_p(k!) by floor(k/p). This validates the peer's argument in the current Slack thread. The forced v is the largest integer with B^v|k!, since B^{u−v}−1 is coprime to B (also for composite B). For B=3 use p=5,t=4,c=1, cutoff k≥15: 4·5^{j−1}>(5j+4)log_3(5j+4)+1 for j≥3, starting at j=3 and growing by factor 5 versus <2. Direct k≤14 gives exactly 2!,3!,4!,6!, last 720. This is a distinct exponential-difference classification; the prime-square chains lack this growing valution lower bound on an exponent, so the same proof cannot establish a global k cutoff.
