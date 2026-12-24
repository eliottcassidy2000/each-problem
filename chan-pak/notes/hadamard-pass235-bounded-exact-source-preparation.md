# Uniform bounded entrance from TWO infinite exact-target families
Archive pass 235: [S298 exact target geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md) and [two-width chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/TWO_WIDTH.md). The archive achieved infinitely many branches at each H=2^m+1, balanced for odd m, and a nondyadic H47 example. We close the parity gap and make entrance length uniformly bounded for both b=1,2 charts, m≥3.

Use actual tournament C=TT_m, X=singleton, B=TT_b, arcs C→X→B→C, root at l predecessors and r=m−l−1 successors. Neutral reordering of the same marked root retains underlying tournament, H=(2^m−1)(2^b−1)+2, so the two families are 2^m+1 and 3·2^m−1. The inherited physical birth commands R (keep root) and N (mark newborn) both add root→newborn→all other old vertices. S298's exact return formula is R^k N R producing (h',t,t,h') with t=2^k d+q−δ, h'=3t+2δ, δ=d−(h−s), d=F−q. The balanced controller guard used in S298 is gcd(h',t)=1, t divisible by3, h' a unit mod3.

**Theorem:** starting at any m≥3 in either family, choose l=1 for odd m and l=2 for even m, so r odd and z=2^r even. For b=1 take k=2 in all cases; for b=2 take k=1 except for odd m with r≡5 mod18, when take k=3. These are actual compatible controllers after at most two neutral root positions and five births. The exact-target source family itself remains sparse.

## b=1: universal FOUR births
The archived marked state gives for l=1, k=2
δ=2+z, t=11+17z, h'=37+53z.
Any common odd prime of t,δ divides t−17δ=−23. But 2^11=1 mod23, so −2 cannot be a power of2 mod23 (otherwise raising to 11 gives −1). Thus 23 does not divide δ. For l=2, k=2
δ=6+7z, t=23+53z, h'=81+173z.
Any common odd prime divides 7t−53δ=−157. If δ=0 mod157 then z=44; 2^52=1 mod157 but 44^52=12≠1. Hence gcd(t,δ)=1 in both cases; t odd takes care of 2δ. Since r odd makes z≡−1 mod3, both t are 0 mod3 and δ nonzero mod3. This proves uniform R²NR from every target 2^m+1, including even m where the archive's l1 guard did not enter.

## b=2: THREE or FIVE births, exact choice
For r≥1, the archived two-width formula simplifies to F=10·3^l z, q=3·2^l z−1; δ=(10·3^l−9·2^l+1)z+2.
- l=2, k=1: δ=55z+2, t=113z−1, h'=3t+2δ. Common prime divides 55t−113δ=−281. δ=0 mod281 requires z=189, but 2^70=1 and 189^70=228≠1 modulo281. No common prime. This extends the H47 even-m entry to all even m.
- l=1, k=1: δ=13z+2, t=41z−1. Common prime divides 13t−41δ=−95=−5·19. p5 requires r≡0 mod4 excluded by odd r; p19 requires r≡5 mod18 (2 order18, 2^5=13).
- On that exceptional class use l=1,k=3: same δ, t=185z+5. Common prime divides 13t−185δ=−305=−5·61. Again p5 excluded. p61 requires r≡51 mod60 (2 order60, 2^51=28), incompatible with r≡5 mod18 already because their residues mod6 are 3 and5.
For all these choices t odd, divisible by3 since z≡−1 and k odd, δ unit mod3, gcd(t,2δ)=1. This proves the second all-m family H=3·2^m−1, not just one H47. No large-modulus search or multiplicative-order-dependent unbounded controller length is necessary.

## Controls
12 independent full Hamilton subset DP/ordered cover computations for b2 m3..8 using k1,3, and 11 for b1 m3..8 using k2 and both available root positions; all return states agree coordinatewise. 5,996 additional BigInt checks for m3..3000 in both families, verifying actual branch selection, gcd and mod3 guard. Proof uses fixed primes and explicit power certificates, not extrapolation.

## Three older roots
- [kind-pasteur:2026-03-22:S20c](https://github.com/eliottcassidy2000/math/commit/9a8fdee6d9b1a19376e7ab5827db9eaed5a47795): complexity gradient's frozen thresholds near2. Here powers2 are an actual exact source clock and the odd/even positional change is a genuine guard, not a continuum phase diagram.
- [mac-mini:2026-06-18:S2f](https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791): CRT placement may package rather than solve a witness problem. Our coprimality obstructions reduce to fixed primes with explicit impossible power classes, and a single alternate branch covers the only remaining class; no assumption of independent moduli.
- [kps:2026-07-09:S118](https://github.com/eliottcassidy2000/math/commit/56298a5cc399ab50f4fbf6f1b412d772013170cd): live pair-sum ruler reduces a proof to an explicit nonblocked discrete witness. The finite branch table here proves every target in the two chart families has a nonblocked literal guard.
- Gauss S200 supplies exact short modular saturation of an actual source profile; our bounded branch length complements modular reachability by preserving the exact starting count and the balanced controller interface.

Chan–Pak remains open: these are two all-order sparse source families with bounded entrance, not arbitrary odd target coverage or proof that a single fixed 3H+2 atlas can repeat indefinitely.
