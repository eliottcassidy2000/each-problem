# Simultaneous squarefree three-square ports: exact fatal primes 3 and 5

Scope: Euler N=a²+2p, N>3, N≡3 (mod 8). This pass follows the other agents' primitive-three-square valuation table, coprime squarefree candidate sieve and two-ended CRT obstruction; it does not pursue my opening speculative seeds.

For a primitive triple x²+y²+z²=N, put P_x=(y²+z²)/2, P_y=(x²+z²)/2, P_z=(x²+y²)/2. All coordinates are odd on the integer sphere. Fix an odd prime q and use uniform primitive triples modulo q². Put alpha=(-1/q), beta=(N/q), T=q²+q alpha beta-[beta=0]; there are q²T such triples by the smooth lifting lemma. The single and double mark counts at different valuation depths are the exact local refinement of Nemenyi's [primitive local factors](https://github.com/eliottcassidy2000/each-problem/commit/14ed1ae6d5925b35fe8f18b6d043f3cdde82bafb).

## 1. Exact all-squarefree local obstruction

Let g=Pr(q² divides P_x), h=Pr(q² divides both P_x and P_y). Three bad marks are impossible, since their simultaneous vanishing forces all coordinates zero modulo q. The exact number of cleared marks K has law

* Pr(K=3)=1-3g+3h.
* Pr(K=2)=3g-6h.
* Pr(K=1)=3h.

For beta=1, alpha=-1, g=2/T and h=0: q² divides the cofactor precisely when the two complementary coordinates are divisible by q. For beta=1, alpha=1, g=2(3-2/q)/T and h=8/(q²T). Indeed b²+c² factors into two linear coordinates modulo q², and the number of ordered pairs with product zero is 3q²-2q; there are two unit roots for a. A double mark fixes the three squared coordinates to N,N,-N, each with two unit roots. For beta=0, alpha=1, g=2(q²-q)R/(q²T), h=0, with R=# roots of a²=N modulo q²; R=q when q²|N and zero otherwise. In this case primitivity forces one of the two norm factors to be a unit. In every other case g=h=0. Thus Pr(K=3)=0 if and only if

    q=3 and N=1 mod 3, OR q=5 and N=0 mod 25.

Proof: on inert square-unit primes, the probability is 1-6/[q(q-1)], zero only at 3. On split square-unit primes it is 1-6(3-2/q)/(q(q+1))+24/(q³(q+1)), positive even at q=5. On split nonunit primes it is either 1 or 1-6/(q+1), zero exactly at 5. No other case vanishes.

Consequently the full three-mark squarefree carrier is **actually empty** for every N=1 mod3 or 25|N, not just small in a distribution model. A pointwise sieve yielding many distinct-prime remainders individually cannot be transferred to the full triple bank without a marked selection. E.g. N=19 has primitive triple 1,3,3 and P_1=9; N=75 has primitive triple 1,5,7 and P_5=25, yet a²+2 prime representations exist (19=3²+2·5, 75=1²+2·37). No contradiction to Euler.

At q=5 with N a nonzero square mod5, a second sharp phenomenon holds: if all three candidates are squarefree at 5, two of them have valuation exactly one and the remaining mark has valuation zero. Indeed the only square residues are 0,1,4. A primitive solution of sum equal to 1 or 4 has either one nonzero square (the two zero coordinates force the corresponding norm to be divisible by 25), or the multiset N,N,-N mod5. Three nonzero squares cannot have any other such pattern. In particular two marked prime norms both greater than 5 force the third to be divisible by 25 in this residue class. In the squarefree-conditioned local model the unique eligible 5-free mark is uniform among the three.

## 2. Joint finite-wheel exact law and positive pair carrier

For a finite prime bank S, impose all the congruences at q². CRT identifies the uniform primitive model with the product of the exact local models, not with the physical integer sphere. Write A=product(1-g_q), B=product(1-2g_q+h_q), C=product(1-3g_q+3h_q). The probabilities that exactly J=0,1,2,3 of the three fixed marks pass every squarefree test are respectively 1-3A+3B-C, 3A-6B+3C, 3B-3C, C. Even at the fatal primes C=0, B>0. Both at 3 (square N) and at 5 (25|N), exactly one mark is eliminated; jointly, they eliminate the same mark with probability 1/3 and different marks with probability 2/3. The two-mark carrier has density at least a constant times (log log(3N))^{-2}, uniformly in finite S. Proof: for q not dividing N, each 1-2g+h=1-O(q^{-2}) with a positive absolute lower bound (at q=3 it is 1/3). For split q|N, the only nontrivial factors occur at q²|N, where 1-2g=1-4/(q+1). Their product is bounded below by a constant times product_{q≡1 mod4,q²|N}(1-1/q)^4; Mertens in the fixed mod4 progression, splitting the product at log(3N), gives the stated loglog exponent (the larger prime contribution is O(1)). In the same way A is bounded below by c/(loglog(3N)), and when neither fatal congruence holds C≥c/(loglog(3N))³. All are local densities only.

A useful future analytic target is to transfer the *two-mark* squarefree carrier to actual primitive triples at growing precision, then retain one marked split-factor parity detector. Ramanujan's large-square norm tail and Hadamard's weighted almost-prime sieve price complementary issues, but neither proves this sphere equidistribution or prime extraction. The fixed-field real-sector result supplies actual primes for positive proportions of conductor windows, not for each N. CRT hostile prefixes further prohibit a mere uniform small-root argument.

## 3. Independent replay

For q=3,5,7,11,13,17,19, enumerate every primitive triple modulo q² and bin by N mod q². Compare literal total, one-mark bad, two-mark bad, all-clear, first mark q-free while others q²-clear, first two clear, and at least two clear, to the formulas (for mixed depth, use H_12=8q when both unit split, zero otherwise). 77,900,028 triples, 1023 residue cases: zero discrepancies. The only zeros of the all-clear count are (3,1),(3,4),(3,7),(5,0) modulo q². This is a complete finite replay of those moduli, not a substitute for the all-prime formulas.
