# Close S43's odd-prime cyclotomic digit-sum conjecture

**PROVED for every odd prime p and every positive tournament order n.** Explicit S43, pass 11, latest index 5040. Source: [S43 cyclotomic valuation theorem and conjecture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/cyclotomic-lattice/NOTE.md). Its final odd-prime closed-form conjecture was only checked for 404 pairs. Here the exact digit-sum profile is proved.

For a tournament T let F_T(x) enumerate all vertex permutations by number of forward consecutive arcs, and put ζ=ζ_p, π=ζ−1 with v_π(π)=1. Write M=max_{1≤m≤n}s_p(m). Then

    min_{T:|T|=n} v_π(F_T(ζ)) = 2 ceil((n−M)/2).

In particular some actual one-back-arc block tournament from the source attains that valuation; no unattained formal affine point is needed.

## Proof

The inherited factorial path-cover and reciprocal-reflection arguments give the lower bound n−M rounded up to even. The source's exact integer affine compiler gives

    D_p(n)=min_{d=n,n−2,...≥1} [n−d+ v_π(A_d(ζ))],

where A_d is the dth Eulerian polynomial; v_π(2)=0 for odd p. The minimum is attained by a member of its explicit triangular actual-tournament family B_s.

Choose h=M if n≡M mod2, and h=M−1 otherwise. Then h≥1: only n=1 can have M=1, and it has matching parity. Let d be the **smallest positive integer with base-p digit sum h**. It is at most n: the minimal integer with a given digit sum increases with the digit sum, and h≤M is attained no later than a number of digit sum M. Precisely, writing h=a(p−1)+b with 0≤b<p−1, its minimal representative is d=(b+1)p^a−1 (with b=0 giving p^a−1). This follows by filling lowest positions first. For odd p, integer parity equals base-p digit-sum parity, so d≡h≡n mod2. Hence it is an available Eulerian generator.

Use the inherited Eulerian Stirling formula

    A_d(ζ) = Σ_{m=1}^d m! S(d,m) π^(d−m).

Legendre's formula gives v_π(m! π^(d−m))=d−s_p(m). By minimality of d, every positive m<d has s_p(m)<h (a larger sum would also force a smaller representative of sum h, by dropping digits). The term m=d has S(d,d)=1 and exact valuation d−h. Every other term has strictly larger valuation, since S(d,m) is integral. Thus there is **one unique lowest-valuation term**, not a hidden cancellation:

    v_π(A_d(ζ))=d−h.

The compiler evaluation at this d yields D_p(n)≤n−h. This is exactly the rounded lower bound n−M+(n−M mod2), proving equality.

## Reusable witness rule
To calculate h, scan the base-p digits of n for maximal feasible digit sum: either m=n, or lower one nonzero digit and fill every less significant digit with p−1. Compute d by the displayed lowest-digit filling rule. Then s=(n−d)/2 names an actual lattice generator. Since the one-back-arc family has an integral unitriangular change of basis to those generators (plus A_n), at least one actual B_j with j≤s must attain the universal minimum. More specifically the least j with the Eulerian-generator valuation meeting the bound gives the first attaining block in triangular order, as all previous generator contributions have larger valuation.

This completes the **specific odd-prime universal cyclotomic exponent conjecture** from S43. It does not answer the unrestricted Chan–Pak Hamilton count spectrum, the metagraph wiring theorem, or the Collatz conjecture.

Three mechanism links: the archived affine triangular actual-family compiler, the earlier Stirling/factorial path-cover content, and the binary-repunit sharp profile (where p=2 requires a genuinely different tangent-valuation analysis). The same named-digit approach compares with composite-cell cycle decomposition and mixed precision CRT guards: preserve the minimal witness, not just the total count.
