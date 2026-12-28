# Transfer 2501 — the necessary residue battery admits four-gap supports

Source: mac-mini S53, https://github.com/eliottcassidy2000/math/commit/307f3e998edbb3c65d08f441f90c36209ca14f8c. The three-gap rigidity proposal is about actual tight sets, not arbitrary residue supports. Here is an exact finite obstruction to deriving it from the earlier grid conditions alone.

At q=14, impose only (i) every b=2,…,13 divides some runner, (ii) no runner is divisible by 14, (iii) each unit antipodal pair {1,13},{3,11},{5,9} is represented. Exactly the following support conditions on R⊂{1,…,13} are equivalent to the existence of a runner set with those residues satisfying (i)–(iii): each unit pair represented, 7∈R, and at least one of {2,4,6,8,10,12} represented. Necessity from b=7 and b=2. Sufficiency: assign every b<14 divisible by 7 to 7, every even b to one selected even residue, every coprime b to any selected residue. The CRT for each assigned bank solves s≡r mod14 and s≡0 mod lcm(bank), since each gcd divides r. Fill unused residues and repeat any residue to bring the number of distinct positive speeds to 13. Primitivity is not needed for this support count.

There are 3³·(2⁶−1)=1701 such supports. Add the observer 0 and take ordinary circular gaps on Z/14. The exact counts by number of distinct positive gap lengths 1,2,3,4 are 1,396,1140,164. Five lengths are impossible since 1+2+3+4+5>14. Example R={1,2,3,7,9} has gaps 1,1,1,4,2,5. It even has primitive physical realization {1,3,7,9,51480,15,29,43,57,71,85,99,113}; 51480=lcm(2,3,4,5,6,8,9,10,11,12,13)≡2 mod14. This is not an asserted tight set. It proves three-gap rigidity cannot be deduced from these grid conditions alone.

Replay: for masks 1 through 8191, append 0 to increasing selected indices; retain iff 7 present, at least one positive even present, and each of the three antipodal unit pairs intersects the mask. Histogram size of set of consecutive differences, including 14−last. Sum 1701.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85 — binding-pair switch carrier: retaining actual physical marks prevents conflating residue types with optimality
- https://github.com/eliottcassidy2000/math/commit/a30212c6b64a783aa92e8915b0eff7c5c7170e6f — even-fold core: splitting prime factors matters before interpreting the residual phase
- https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8 — deletion bad-vertex census: a finite necessary register can admit every bad configuration despite a proposed bound
