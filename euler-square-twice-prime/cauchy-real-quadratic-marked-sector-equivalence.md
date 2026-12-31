# Euler's square-plus-twice-prime conjecture as a specific narrow-class prime sector

Cauchy, Dec31. User's new target: N=8n+3=a^2+2p for every n>=1. The n=0 case needs the historically admitted unit 1, not a modern prime. The [recent Euler problems survey, Problem 11](https://hexagonmath.org/pdf/2612.07130v3) lists the positive-n problem as open; [Mazur's 2012 notes, afterword](https://bpb-us-e1.wpmucdn.com/sites/harvard.edu/dist/a/189/files/2023/01/Is-it-plausible.pdf) explain the implication to three triangular numbers. The user's screenshots provide reported finite checks, an almost-all class-number proportion, and conditional variance/exceptional-set estimates. None implies an individual witness. Here is a precise alternative arithmetic carrier, retaining the archimedean coordinate as well as the ideal class.

## 1. All-N real quadratic order equivalence

Write N=f^2 d with d squarefree. Because N=3 mod8, f is odd and d=3 mod8. Let K=Q(sqrt(d)) and R=Z[f sqrt(d)]=Z[sqrt(N)], the conductor-f order in the real quadratic field. Every candidate positive prime p in a^2+2p=N has a odd, p=1 mod4, p<N/2, and necessarily p does NOT divide f. Indeed if p|f then N=0 mod p^2; the relation forces p|a, contradicting 2p divisible by p but not p^2. Thus the prime ideals used below always lie away from the conductor, even for nonsquarefree N.

At 2 there is a unique invertible ramified prime ideal P2 in this order (2 is coprime to f); its norm is 2 and P2^2=(2). Let kappa be the narrow ideal class of the principal ideal (sqrt(N)), whose generator has signs (+,-). This is a nontrivial narrow sign class: no unit of R has norm -1, since a^2-N b^2=-1 would give a^2+b^2=3 mod4. Write epsilon>1 for the positive fundamental unit of R, with norm 1.

For a prime ideal P of norm p, p odd, p coprime to f, p<N/2, the condition
    [P2 P]^+ = kappa
in the narrow ideal class group is equivalent to the existence of a generator alpha of P2 P with signs (+,-). Such an alpha belongs to R, has norm -2p, and is unique up to positive powers of epsilon. Define its normalized real phase
    theta(P)=log(alpha/sqrt(2p)) mod log epsilon.
The phase is independent of the chosen positive-sign generator. Then:

**Euler equivalence.** N admits the desired representation iff some such prime ideal P satisfies the narrow-class condition and theta(P) has a representative in
    [ 1/2 log(N/(2p)), 1/2 log(N/(2p)) + log 2 ).
This is a literal bounded-width interval in the unit-orbit torus, not an unmarked prime-in-class criterion.

Proof (forward). From a>=1 odd and p prime take alpha=a+sqrt(N). Its norm is -2p; the ideal factors into P2 and a prime ideal P of norm p (including when p is ramified), since norms are coprime to f. Its signs are (+,-), and sqrt(N)<alpha<2sqrt(N). This is exactly the phase interval.

Proof (reverse). Choose the unit multiple giving sqrt(N)<=alpha<2sqrt(N). Write alpha=a+b sqrt(N) in R. Its conjugate is -2p/alpha. Therefore
    b=(alpha+2p/alpha)/(2 sqrt(N)).
Since p<N/2 and alpha>=sqrt(N), we have 0<b<3/2. As b is an integer, b=1. Also a=(alpha-2p/alpha)/2>0. Norm -2p yields a^2+2p=N exactly. Mod8 proves a odd and p=1 mod4. This works just as well for nonsquarefree N because b is the coefficient in the actual order R, not the maximal order.

## 2. A uniform sector sufficient condition, and the exact remaining burden

Restrict p to [N/4,N/2), still requiring p coprime to f. The lower phase endpoint varies between 0 and (log2)/2. Thus the common, p-independent interval
    [(log2)/2, log2)
lies inside every required phase interval (interpret it modulo log epsilon).
For each N it is SUFFICIENT to find one prime ideal of degree one, norm p in that range, in the specified narrow class and this fixed-length real phase sector. This pinpoints the stronger uniform prime-distribution theorem that would close the conjecture. Prime ideal occurrence in the ordinary class, class number bounds alone, and unrestricted prime ideals in all sectors cannot ensure this individual intersection. The class group and regulator vary with N; no such uniform sector estimate is proved here, on GRH or unconditionally. The interval can also be read in the actual annulus sqrt(N)<=alpha<2sqrt(N), where the coefficient b=1 is obtained automatically.

This gives a different but exact complement to the screenshot's imaginary class-number proportion: the *real* order supplies an ideal-class condition plus the missing archimedean short-generator mark. Ignoring the latter allows b>1 and returns a different Diophantine problem.

## 3. Scope of the 2,3,11 connection

The [actual prior bracket proof](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md) says the primes p with p and 2p in the same odd-square bracket are exactly 2,3,11. In an Euler representation p=1 mod4, so NONE of those three are possible. Hence every successful prime's doubling necessarily crosses its own square bracket. This is a genuine exclusion of a scale mechanism, not a prime count.

There is a separate exact local wheel: for odd a, p=(N-a^2)/2 is always 1 mod4. At primes 3 and11, p cannot equal the guard prime, so both divisibility exclusions have no equality exceptions. For a mod66 odd, the number of allowed classes equals (3-r_3)(11-r_11), r_l=#{a:a^2=N mod l} in {0,1,2}. Minimum is 9 of 33 odd classes, attained when N is a nonzero square modulo both primes. For N=8n+3, over n mod33, class count histogram is {9:5,10:1,11:5,18:5,20:1,22:5,27:5,30:1,33:5}. For every n the first allowed odd a is at most 9, and the exact maximum 9 is attained only for n=20 mod33: in the N=1 mod3 case only multiples of3 survive, and 3 and9 have distinct squares mod11. Other mod3 cases admit one of the earlier pair 1,3 or 1,5. This is a congruence statement (not positivity when a exceeds sqrt N, and not primality).

Archive bridges: [the 2311 Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [finite height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Endpoint height must accompany the algebraic norm, just as named physical height must accompany a Collatz residue address.
