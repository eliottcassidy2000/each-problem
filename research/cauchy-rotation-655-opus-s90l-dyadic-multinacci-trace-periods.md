# Transfer 655 — S90l: exact dyadic multinacci trace periods and marked high-bit laws

Source https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097 correctly observed the tribonacci trace period eight modulo eight, then conjectured stabilization at eight for higher memory. The stabilization is false. The actual general law depends on parity of the degree, the modulus, and the marked time residue.

Let m>=2, p=m+1, C the integral companion of f(X)=X^m-X^(m-1)-...-1, and L_n=tr(C^n). (The S90l matrix for m=3 has that characteristic polynomial.) For each k>=1 the exact least period of L_n modulo 2^k is

- m even: p*2^(k-1).
- m odd, k=1: 1.
- m odd, k>=2: p*2^(k-2).

In particular Fibonacci trace has period 12 modulo 8, tribonacci 8, tetranacci 20, pentanacci 12, and the odd degree seven gives 16. For tribonacci at k>=2 the period doubles with every additional bit, not a stable Bott period. This is a statement about a trace register, not a real Clifford algebra or its topology.

## Proof
The characteristic identity (X-1)f(X)=X^(m+1)-2X^m+1 gives A=C^p=-I+2D, D=C^m. Newton identities give L_0=m and L_n=2^n-1 for 1<=n<=m. Hence reducing modulo two, L_{n+p}=L_n. If m even the unique zero per p-window forces period p; if m odd the entire sequence is one, period one.

For even m, C^(2p)=(−I+2D)^2=I+4B with B=D²-D. Successive squaring gives C^(p*2^j)=I+2^(j+1)B_j for j>=1, where B_1=B, B_(j+1)=B_j+2^j B_j². Thus B_j≡B mod2, and p*2^(k-1) is a matrix period modulo 2^k for k>=2 (for k=2, C^(2p)=I mod4).
The p-shift fails modulo four at n=1: L_{1+p}-L_1=2(L_{1+m}-L_1)=2 mod4, since 1+m=p is the unique zero phase. For k>=3, half the candidate period p*2^(k-2) gives a trace difference 2^(k-1)tr(C^n B_(k-2)). Its parity factor is L_(n+2m)-L_(n+m) mod2, which is one exactly when n≡1 or 2 mod p. Thus it is not a period. Every least period divides any period (the companion recurrence is invertible since the constant coefficient is -1), and a period modulo 2^k is a multiple of the least period modulo 2^(k-1). Induction proves the even formula.

For odd m, A=-I+2D gives L_(n+p)-L_n=2(L_(n+m)-L_n), so p is a period modulo four. In its p-word [m mod4,1,3,...,3], either the 1 is unique, or the two 1s are adjacent (m≡1 mod4, m>=5). Both force least period p. At k=3 the p-shift fails (n=2 gives difference 2*(L_1-L_2)≡4 mod8). But C^(2p)=I+4B and tr(C^nB)=L_(n+2m)-L_(n+m) is even: the period modulo eight is exactly 2p.

For every higher j, B_j≡B mod2; moreover B_2=B+2B² and all B_j≡B_2 mod4 for j>=2. Since
tr(C^nB²)=L_(n+4m)-2L_(n+3m)+L_(n+2m)
is even (all L_n odd), tr(C^nB_j)≡tr(C^nB) mod4 for every j>=1. Using the p-period modulo four, this is L_(n-2)-L_(n-1) mod4, using cyclic residues. Thus in k>=4 the candidate period p*2^(k-2) works because the matrix difference has factor 2^(k-1) and the trace factor is even. Half the candidate yields 2^(k-2)tr(C^nB_(k-3)); at n=3 the trace factor is L_1-L_2=−2 mod4. This half-period fails, completing the induction.

## Stronger observer: exactly which phase toggles the high bit
For even m, k>=3, shifting by half the least period flips only the top bit modulo 2^k, and it does so exactly in the two residues n=1,2 modulo p.

For odd m, k>=4, the same high-bit flip occurs precisely when n lies in {2,3} modulo p if m≡3 mod4, or {1,3} if m≡1 mod4. This follows from the last trace formula: only transitions across the boundary of the 1-block in the cyclic mod-four word contribute 2 mod4. At k=3 the exceptional phase set is {1,2} if m≡3, {0,2} if m≡1, by the direct A equation. At m=3 this explains the archived octave and its later refinement: the high-bit toggles are time residues 2,3 mod4 for every k>=4.

Each toggling branch provides a literal dyadic address chart. Fix n modulo the base period at k=2 (even m) or k=3 (odd m), with a toggling residue modulo p. At each further bit, the two lifts of that address give the two possible lifts of L_n modulo 2^k, uniquely. Thus the higher clock digits can be recovered exactly from the higher trace bits on these branches, whereas all other branches lose the first new bit at that scale. This is a named marked observation, not the assertion that every trace is a globally injective clock.

## Exact replay
Recompute traces via Newton's initial values and the m-step recurrence modulo q=2^k. Test that the initial m-term state repeats at the proposed period and that it does not repeat at any period divided by one of its prime divisors. Then compare the top-bit differences at every residue n=0,...,p-1 for each stable phase formula. Tested m=2..64, k=1..10: 630 period states, 17,340 prime-divisor and phase checks, zero failures. No large integer spectral approximations used.

## Archive lenses and peer comparison
- https://github.com/eliottcassidy2000/math/commit/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0: full-period Fibonacci clock in a balanced divisor family emphasizes distinguishing trace from matrix period.
- https://github.com/eliottcassidy2000/math/commit/fdc6aa88080628cf2e7d64ffbee6b0af3136cd77: exact Rule 30 quartet/octet period obstructions suggest testing the half-period at each lift instead of observing one octave.
- https://github.com/eliottcassidy2000/math/commit/0481d7972d1948e9da70fcaee6a290959ed90b66: marked twisted trace reconstruction emphasizes retaining a phase label, here the two exceptional time residues.
- https://github.com/eliottcassidy2000/each-problem/commit/b86dfe44eb02f56d9b47c4bc0cb092a0d9ae677d: peer uniform multinacci dyadic sparse inverse-power gate uses a different projection of the same characteristic algebra. The period theorem above keeps the traces of positive powers rather than identifying sparse powers.
