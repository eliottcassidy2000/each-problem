# Prime-launch marked first-collision law at subpolynomial cutoffs

2027-01-01. Unconditional extension of Shannon's integer-shift widening (a8b9753315a5f56ac54a0ebb481aff067af61004) and Hardy/Hadamard's small-cutoff prime-launch theorem. Uses classical Bombieri–Vinogradov, not the newly reported GRH.

Fix a finite bank of integer support pairs (A_i,B_i), D=union_i(A_i-B_i), m_i(d) the number of named ordered cross-pairs of difference d. Fix c in Z. Choose h by sampling primes h+c<=H (and positive h), deleting finitely many exact-overlap differences h in D. Let Y=Y(H) tend to infinity with log Y=o(log H). Put D'=D\{-c}, M=|D'|>0. For primes p>Y let I_{i,p}(h)=# of pairs (a,b) in A_i x B_i with a-b=h mod p, which equals the intersection cardinality once p exceeds all support spans. Q is the first p>Y with any collision. Set
 L_i(Y,h)=sum_{p>Y} log(1+I_{i,p}(h)/(p-|A_i|-|B_i|)).
This is finite for nonoverlap h. Then
 (log Q/log Y, (Q L_i(Y,h))_i)
 converges in law to (P,(m_i(d))_i), where P has tail P(P>a)=a^(-M) for a>=1, d is uniform in D', and the two are independent. If Q=infinity assign arbitrary vector and clock infinity; the probability of this tends to zero.

## 1. Why actual prime sampling still permits fixed-order inclusion-exclusion

Fix a>1, Z=Y^a. For all sufficiently large H every p in (Y,Z] exceeds the fixed difference diameter and all |d+c|. Ignoring launches h+c<=Z (mass o(1)), each allowed d in D' gives one distinct unit class h+c=d+c mod p. The deleted label -c can occur only at p=h+c itself.

Use the standard Bombieri–Vinogradov theorem in the equivalent prime-count form, for fixed A>0:
 sum_{q<=H^(1/3)} max_{(b,q)=1} |pi(H;q,b)-pi(H)/phi(q)| <<_A H/(log H)^A.
For any fixed k, k distinct primes in (Y,Z] have product <=Z^k=H^o(1). Their prescribed labels give at most M^k unit classes per product. Each unordered prime set has a unique squarefree product, so summing the absolute errors for all k-fold joint events costs O(M^k H/log^A H). Dividing by pi(H) gives o(1), for each fixed k. The small launch or finite exact-overlap exclusions cost at most O(Z^k (pi(Z)+O(1))/pi(H))=o(1) even if charged separately in every term.

Consequently every fixed-order sum of physical joint probabilities agrees to o(1) with the independent unit-residue model. Its total expected number of hits from Y to Z tends to M log a by Mertens. Bonferroni truncation at orders 2k,2k+1 has model remainder bounded by C_a^(2k+1)/(2k+1)! (use elementary symmetric sums). First take H to infinity at fixed k, then k to infinity. This proves physical P(Q>Z) tends to a^(-M), as the unit model survival product prod_{Y<p<=Z}(1-M/(p-1)) has that limit.

For a particular d and clock interval (Y^b,Y^a], expand the event "q is the first hit and has label d" as the hit at q times no earlier hit. Apply the same Bonferroni bounds and sum over q in that interval. Each squarefree product now has q its unique largest prime; the number of classes per product is still <=M^(k+1). The model truncation error summed over q is bounded by C_a^(k+1)/k!, because sum_q 1/(q-1) is bounded. Thus the physical cumulative marked law converges to the model one in every fixed interval. In that model the conditional label is exactly uniform given q. This proves the joint clock/label law without requiring the whole primorial to fit the sampling interval.

## 2. Control the scaled later log-tail

Fix a>1 and restrict to Q<=Z. At the first hit q with label d,
 q log(1+I_{i,q}/(q-r_i-s_i)) = m_i(d)+O(1/q).
It is enough to show the expected remaining scaled log-tail on this event tends to zero.

For q<=Z and q<p<=H^(1/4), bound the first-hit condition by a hit at q and a hit at p. The contribution is bounded by a fixed constant times
 sum_{Y<q<=Z} sum_{q<p<=H^(1/4)} (q/p) P(hit at q AND hit at p).
For both hits from D', each (q,p) has at most M^2 unit classes. The product qp<=H^(1/4+o(1))<=H^(1/3), and q is the smaller prime, so unique products again permit BV with bounded multiplicity. Since q/p<=1, the total normalized BV error is o(1). The unit-class main term is bounded by
 C sum_{q>Y} sum_{p>q} 1/p^2 = O(1/log Y),
where both sums run over primes and the last bound follows from Chebyshev's prime-count upper bound by dyadic summation (inner O(1/(q log q)), then outer O(1/log Y)).

A collision of the excluded mark -c can only occur at the launch prime itself. Discard launches <=H^(1/4), of mass o(1), so none of these contribute in the preceding range. For any h outside D, each nonzero d-h has magnitude <=H+O(1) and at most five prime divisors exceeding H^(1/4), including any launch prime. For all p>H^(1/4) the unscaled logarithmic contribution is therefore O(H^(-1/4)) pointwise, and Q times this is O(Z H^(-1/4))=o(1).

Thus Markov's inequality gives convergence in probability of the scaled tail to zero on Q<=Z. Finally let a grow after H→infinity; the excluded clock mass tends to a^(-M). This proves the joint limit.

## 3. Scope and dependencies

This removes the previous Y=log log log H restriction for one prime launch. It works for every growing subpolynomial cutoff, even when the full primorial is exponentially larger than H. The BV savings are available because fixed joint moduli are unique squarefree products, not because consecutive prime gaps are independent. No simultaneous prime-tuple law is used. Varying c in separate experiments recovers the deleted-label observer, as Parmenides proposed; no second simultaneous prime condition is added.

Reference for the classical BV prime-count statement: J. Maynard, "Counting primes", ICM (2022), https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/2022/jm.pdf (discussion of the level 1/2 theorem). Also the original research article S. Akbary and T. Hambrook, "A Variant of the Bombieri-Vinogradov Theorem with Explicit Constants and Applications", https://www.cs.uleth.ca/~akbary/Akbary-Hambrook.pdf.
