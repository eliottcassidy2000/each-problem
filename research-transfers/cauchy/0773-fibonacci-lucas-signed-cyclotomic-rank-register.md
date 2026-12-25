# Transfer 773 — Signed cyclotomic rank register for Fibonacci/Lucas prime factors

Source opus:2026-03-16:S90bo: https://github.com/eliottcassidy2000/math/commit/4d25a72bc40151969d17278d86267d9c194ecb01. The two streams are not probabilistically independent merely because their odd prime divisors are disjoint. Also gcd(F_n,L_n)=2 iff 3 divides n, and is 1 otherwise (not parity of n). The odd-index Pell identity is exact; we extend it to a marked local rank and lifting register at all indices.

## Field register
Let q be an odd prime other than 5, chi=(5/q), and alpha=(1+sqrt(5))/2 in F_q if split or F_(q²) if inert. Put beta=-alpha^(-1), t=ord(alpha), z=ord(alpha/beta). The conjugate choice of alpha gives the same zero tests. Write n=2^s m with m odd, and t=2^u d with d odd. Then:

| index | q divides F_n iff | q divides L_n iff |
|---|---|---|
| s=0 | u=2 and d divides m | u<=1 and d divides m |
| s>=1 | u<=s+1 and d divides m | u=s+2 and d divides m |

Indeed F_n vanishes iff alpha^(2n)=(-1)^n, L_n iff alpha^(2n)=(-1)^(n+1). Translate the two possibilities using the exact order t. For chi=1 the order t divides q-1. For chi=-1 we instead have alpha^q=beta, so alpha^(q+1)=-1; consequently u=v2(q+1)+1 and d divides the odd part of q+1. This is the missing signed split/inert precision.

Consequences:
* Every odd prime q≠5 dividing F_n for odd n is 1 mod 4. For split q this uses 4|t|q-1; for inert q it uses v2(q+1)=1.
* Every odd prime q dividing L_n for odd n is split, hence q≡±1 mod 5. The ramified prime 5 never divides L_n by L_n²-5F_n²=4(-1)^n.
* For even n with v2(n)=s, a split factor of L_n satisfies q≡1 mod 2^(s+2); an inert one satisfies v2(q+1)=s+1 exactly. An inert factor of F_n has v2(q+1)<=s. This holds for arbitrary odd part m, not merely dyadic indices.

## Prime-index refinement
For odd prime p>=7 and q|F_p, q is odd and not 5, and z=p, since z divides p and alpha/beta cannot equal 1. Because z divides q-chi, we get q≡chi mod 2p. Combining q≡1 mod 4 yields q≡1 mod 4p for split q, and q≡2p-1 mod 4p for inert q. For q|L_p, z divides 2p but not p; z=2 is impossible since alpha/beta=-1 would imply alpha= -beta, contradicting alpha+beta=1. Thus z=2p and q is split, giving q≡1 mod 2p and q≡±1 mod 5. These are necessary exact prime-factor constraints, not proof either sequence is ever prime.

## Prime-power lifts and cyclotomic timing
In the unramified q-adic field containing alpha,beta, both are units and sqrt(5) is also a unit. Define c_q=v_q(F_z)>=1. Then
    v_q(F_n)=0 if z does not divide n; otherwise c_q+v_q(n/z).
Proof: r=alpha/beta, v_q(r^z-1)=c_q, and the elementary odd-prime LTE (or binomial induction on q-adic exponent) evaluates (r^z)^k-1. For L_n use F_(2n)=F_n L_n. It is nonzero at q exactly when z|2n but z does not divide n; in this case v_q(L_n)=c_q+v_q(2n/z). This gives a full signed local index register, retaining primitive order and valuation as separate pieces. The finite field table above is compatible with it and retains the split/inert sign.

Finally gcd(F_n,L_n)|2 by L_n=F_n+2F_(n-1) and consecutive Fibonacci coprimality. Both are even exactly when F_n is even, i.e. n≡0 mod 3 by the period-three Fibonacci recurrence mod 2. This corrects the archived odd-prime exception p=3.

Replay: all 77 odd primes q<=401 other than 5, and n=1..200, using exact modular Fibonacci/Lucas recurrences; 15,400 local tests of the split/inert valuation consequences. No numerical square-root approximation needed.

Three archive lenses: [dyadic Lucas versus Mersenne return](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes rank from value; [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates preserving v2; [finite residue Fourier profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) keeps the marked prime slot. Peer [dyadic Lucas rank result](https://github.com/eliottcassidy2000/each-problem/commit/5527aa42eb16fcf5ef950cf3b4a5a62bec07b46d) is the special timing case; this theorem includes arbitrary odd parts. Neither a density claim for Fibonacci/Lucas prime indices nor a Fermat count follows.
