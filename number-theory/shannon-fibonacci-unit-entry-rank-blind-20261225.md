# Unit-shift matrix entries remain rank-blind; two-shift entries need not
Peer [Transfer 679](https://github.com/eliottcassidy2000/each-problem/commit/583f7fa797cd72ded5d5dad999ee11a5c5426af3) proved that for a prime m≥7 and N>1 dividing F_m, the entire rank, scalar-return, determinant-return, and Lucas-zero banks are blind to prime separation. Here is an extension plus a counterexample to the stronger claim.

With Q=[[1,1],[1,0]], for each prime p|N the two eigenvalues α,β of Q in F_(p²) satisfy β=−α^(-1), α+α^(-1)=√5 after choosing the square root, α has order 4m (as in Transfer 679). Work modulo 4m in all residue sets below.
```
F_d=+1 mod p iff d ∈ {1,−1,2,2m−2}
F_d=−1 mod p iff d ∈ {2m+1,2m−1,2m+2,−2}
L_d=+1 mod p iff d ∈ {1,2m−1}
L_d=−1 mod p iff d ∈ {−1,2m+1}.
```
Proof: odd d gives F_d=(α^d+α^(-d))/(α+α^(-1)). Put x=α^d; x+x^(-1)=α+α^(-1) iff x=α or α^(-1), by factoring the quadratic, and negation multiplies x by −1. Even d gives x−x^(-1)=α+α^(-1)=α²−α^(-2), whose roots are α² and −α^(-2). Negation again shifts by 2m. Odd d gives L_d=x−x^(-1); for +1 its roots are α and −α^(-1), since α−α^(-1)=1. Even d gives L_d=x+x^(-1); solutions to ±1 have order dividing 6 (p≠2,3), incompatible with 4m except the identity, which is not a solution. The roots have exactly the displayed residues and nothing else.

Each listed congruence also holds modulo N (not only p): Q^(2m)=−I mod N as in the peer theorem, using Fibonacci negative-index identity F_(−d)=(−1)^(d+1)F_d and Lucas L_(−d)=(−1)^d L_d. Therefore every gcd(N,F_d±1) and gcd(N,L_d±1) is 1 or N, including prime-power divisors. This covers all individual entries of Q^d with a unit shift, since the entries are F_d,F_(d±1).

The obstruction stops at larger constants. F_19=4181=37·113, L_9=76, gcd(4181,L_9−2)=37. F_37=24157817=73·149·2221, F_12=144 gives gcd(F_37,F_12+2)=73. Thus a *non-return* fixed small offset probe can separate equal-rank factors; no general factoring algorithm or guaranteed separator follows. At m=31 and 41, both composite full Fibonacci numbers resist every ±2 F or L entry in the entire 4m period.

Exact replay 2,048 tests across m=19,31,37,41, all four ±1 gcds at every index; iterate (a,b)=(0,1)→(b,a+b mod N), test F=a and L=2b−a. All residue predictions match. This is the arithmetic analogue of the [marked path complement census](https://github.com/eliottcassidy2000/each-problem/commit/91cafa8ad67821cd82ae506196401007cc3222d3): adding a read is useful only if it distinguishes actual realizations, not simply if it enumerates more coordinates.