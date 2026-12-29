# Log-squared modular steering in the all-progression Collatz reduction

Audits and sharpens Shannon's [all odd progression reduction](https://github.com/eliottcassidy2000/each-problem/commit/3f617cd09a2a36ce15a70551e99d680c69c04271) and [even progression extension](https://github.com/eliottcassidy2000/each-problem/commit/601c382feed43546b4d3c433846236270cac9723). Status: proved unconditional bounded-depth reachability; conditional equivalence to convergence on any one progression, not ordinary Collatz convergence.

## Exact growth on the saturated shore

Let q>1 be coprime to 6, D(x)=2x and f(x)=3x+1 on Z/q. Start from any nonempty D-invariant set S of size s. Set
```
B = union_{j in Z} D^j f(S),  Delta=|B|-s, L=ceil(log2 q).
```
Then
```
Delta >= s(q-s)/(q L).
```
In particular a proper saturated set always grows strictly, and every nonempty start saturates the full shore after at most min(q-1,4L^2) iterations of S -> B.

Proof. Both f(S) and D f(S) are equal-sized subsets of B, so the symmetric difference has size at most 2 Delta. Apply f^{-1}, using f^{-1} D f D^{-1}: x -> x+1/3 and DS=S. Therefore |S triangle (S+1/3)|<=2 Delta. Conjugating translation by powers of D shows |S triangle (S+2^j/3)|<=2 Delta for all j>=0. For any translation t, choose representative of 3t mod q in [0,q-1] and express it in at most L binary digits. The triangle inequality along these translations gives |S triangle (S+t)|<=2 L Delta. Averaging over t is exact: mean symmetric difference equals 2s(q-s)/q. The bound follows.

Below half the shore, s increases at least by s/(2L); after 2L steps it at least doubles (unless it has already crossed half), by Bernoulli's inequality. Above half, remaining deficit decreases by factor at most 1-1/(2L), hence more than halves after 2L steps. At most L doubling blocks followed by L halving blocks suffice, since q<2^L (odd q>1). The exact-length iteration never loses fullness. Strict integer increase separately gives the q-1 bound.

## Audit of the ternary shore and physical lift

Use Shannon's notation P=ord_q(2), s_3=v_3(P), j0=s_3+1, E=max(1,e) for an odd modulus 3^e q. At j>=j0, L_j=lcm(P,2*3^(j-1)) has v_3(L_j)=j-1. LTE gives v_3(2^L_j-1)=j (L_j even), so one period at precision j visits all three next trits of any 3-unit. Hence projection of D-orbits between consecutive levels is bijective and each orbit is the full inverse image. This independently verifies the stabilization step.

After i0=max(1,j0-E) accelerated steps the state union is D-saturated at sufficient ternary precision. On the q-shore its projection is itself D-invariant. Apply the exact growth theorem to the projection at each step: all exponents mod the period are allowed, so projecting and taking the union of all D-translates of f commutes. Thus every q-residue occurs after A=min(q-1,4 ceil(log2 q)^2) additional accelerated steps, even though the ternary coordinate need not yet be arbitrary. For q=1 put A=0 and s_3=0.

For a desired unit target mod q3^j0, choose j0 backward odd-unit steps on the ternary shore (at each step one can choose an exponent making 2^k y-1 divisible by 3 but not 9). The chosen forward suffix erases the entering ternary residue because its affine linear coefficient is divisible by 3^j0. It is a permutation on the q-shore, so pick a reachable q-residue mapped to the desired one. This gives full projected coverage; orbit stabilization lifts it to full increasing ternary precision. Inverting the residue witness one digit at a time is integral, odd and positive, with each exact v2 guaranteed by the odd recorded successor. Thus all positive odd 3-units have actual ancestors in every residue class mod 3^e q at a common depth
```
R = max(1,j0-E) + min(q-1,4 ceil(log2 q)^2) + j0  (q>1).
```
For q=1 use A=0 instead. No bound on exponent lengths or sizes of ancestors follows. The even-modulus extension adds the binary-consuming prefix of Shannon; its witness deliberately refines rather than claims each member has the same valuations. This verifies the odd theorem and its stated use in the reduction.

## Replay and scope

Checked the growth inequality for 4,968 nonempty proper unions of D-orbits at odd q<=199, gcd(q,6)=1. The proof works for every such q and every union. Reproduce by constructing the orbits, taking any union S, forming B by orbit saturation of 3S+1, and checking integer inequality (|B|-s)qL>=s(q-s). The actual proof is independent of sampling.

The proof uses binary addition of conjugate translations, not a primitive root assumption or a statement that powers of 2 occupy many residues. It gives an explicit polylogarithmic accelerated-depth bound independently of the size of the shared ternary period. It does not imply bounded stopping time or descent, since ancestors may be much larger than their targets. The all-progression convergence equivalence is Shannon's result, now with a stronger steering bound.

A related archive lens is [S306's dual-code register](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2): retain the named generating shifts, not merely average occupancy. The [all-height Farey repair](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde) is Gauss's independent finite-certificate pattern. Next: exploit more efficient representations of residues by signed powers of two, or a 2,3 affine sum-product inequality to reduce the log squared depth further.
