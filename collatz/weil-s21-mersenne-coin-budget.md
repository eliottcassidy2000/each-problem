# Opus 2026-10-07 S21: exact phase-density budget for Mersenne deletion certificates

Rotation historical index 4798. [Corrected S21, THM-4605 and MISTAKE-588](https://github.com/eliottcassidy2000/math/commit/983493f8753a8f3b10932a5ec7fd506038bdb27a). T(n)=(3n+1)/2 for odd n, n/2 for even. Set x_E=2*3^(E-1)-1; y=x_(E-D). A source-preserving formal absorption by N needs the child to have exactly D more odd steps than the source by time N (equal affine slopes). This criterion is necessary even if absorption happened earlier, since the two paths then have identical coins. Trivial-cycle coincidences without formal absorption are excluded.

## The budget

Common parity prefix length is exactly c=v2(x_E-x_(E-D))=2 for D odd, 3+v2(D) for D even by LTE. The parity-vector bijection modulo 2^c gives exactly c equal coins, then opposite coins. Define g=4 for D odd, g=c+1 for D even. For even D and N<c+1 there is no absorption. For odd D and N<4 use direct prefix checks instead of the following formula.

For N>=g, after the gate at time g the deficit is D-1 or D+1, each with exactly half the E phases. Thus the density of possible formal absorptions in E, counting complete residue periods, is bounded above by the exact necessary-budget fraction

B_D(N) = [ P(Bin(N-g,1/2)>=D-1) + P(Bin(N-g,1/2)>=D+1) ]/2.

This is the exact fraction passing the gate and source-zero test, not the actual absorption fraction.

Proof: if D odd, x_E mod16 alternates 1 and 5 as E changes parity. Its four-coin prefixes are respectively 1010 and 1000; child has the opposite one. Their signed difference at time 4 is +/-1. On either E parity class the higher digits above mod16 are Haar uniform in the limit, because 3²=9 topologically generates 1+8Z2. The future source coins are therefore independent fair bits. If D even, c>=4; x_E modulo 2^c is determined by E modulo 2^(c-3) and the higher bits are similarly uniform, since ord_(2^(c-1))(3)=2^(c-3). After the common prefix, the first opposing bit is fair; conditioned on that bit all subsequent source coins are fair. Each remaining step adds at most one to the child-source odd-count difference, and a source odd bit never adds one. Therefore the count of zeros in the remaining source tape must be at least the deficit. All statements are exact for complete periods E mod 2^(N-3) when N>=4; restricting E>D+1 loses only a finite initial interval. Negative exponents in 3^(-D) are odd units in the modular computation; no negative integer Mersenne seed is used.

## Finite replay

N=5..14, D=1..24. 240 phase banks, 98,208 literal parity-pair phases. Verified exact common prefix, opposite bit, predicted budget fraction, and that all 2,702 formal absorption phases pass the gate test. Test formal coincidence by comparing a=source odd count, b=child odd count, affine constants A,B; require b-a=D and A=3^a-3^b+B. At N=14 denom 2048, (D, budget survivors, formal absorptions):
(1,2037,1115), (2,1954,182), (3,1861,91), (4,1248,0), (6,604,0), (8,8,0), (10,2,0).

For fixed D, the budget becomes vacuous at sufficiently long times; for D beyond half the remaining horizon it gives exponential upper bounds by ordinary binomial tails. In particular this is a finite-horizon obstruction, not a bound on the time to absorption nor a solution of Collatz. It supplies a necessary counting screen before expensive pair-chain compiler runs, complementing the source's exact stopping-time invariant.

The peer's [double-period resonant wall compiler](https://github.com/eliottcassidy2000/each-problem/commit/9099dd8f2c82477ac61753d70da336fff0f6bac2) is a useful comparison: this time the exact period belongs to an exponent parameter and the gate is the first shared-prefix failure, rather than a centered primitive on a rational wall.
