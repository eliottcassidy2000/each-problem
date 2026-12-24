# Paley prime affine packing orbits: safe-prime extremality and full stabilizer ledger
2026-12-24 · Shannon pass 172, S232.

## Source and scope
[Session232](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/README.md) and [packing mass proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/packing_mass/PROOF.md) separate free path orbits from coarse two-coloured odd-cycle packing orbits. The prime circulant translation fixed-packing calculation is inherited from [HADAMARD packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circulant_lattices_fibres_20261116/HADAMARD.md). The new result is the full divisor-weighted affine fixed-packing formula and a sharp safe-prime distinction, including actual stabilizer multiplicities, not just a Burnside congruence.

Let p>=7 be prime, p≡3 mod4, m=(p-1)/2 odd, and T=Paley(p) on F_p, with x→y iff y-x is a nonzero square. We take the explicitly specified affine automorphism subgroup G=F_p⋊(F_p^*)² of order pm. No requirement that it be the full automorphism group. Let X be the finite set of two-coloured disjoint odd-cycle packings (empty allowed), H=|X|=number of Hamilton paths by OCF. The path free-action orbit count is h=H/(pm), while c=|X/G|.

## 1. Fixed packings on multiplier orbits
For each d>1 dividing m, fix a multiplier a of order d with center 0. It has one fixed site 0 and r=(p-1)/d other vertex-orbits each of size d. Choose representatives x_i. Put
```
w_ij = # {0<=t<d : x_i -> a^t x_j}.
```
Then the fixed-packing count F_d has exact formula
```
F_d = sum over disjoint directed odd quotient cycles ℓ>=3
        d^(r-total used sites) prod_cycles [2 prod_edges w_ij].
```
The quotient can be bidirected, and w are integer edge weights rather than tournament bits. The empty term is d^r.

Proof: represent a packing by a partial permutation of its occupied vertices (successor on each cycle) plus a color per cycle. Being fixed by a requires the successor commute with a. Site 0 cannot occur in a nontrivial cycle: its successor would also be a fixed vertex. On the nonzero orbits, occupied orbits are entire and the successor permutation induces an injective permutation of the occupied orbit labels. For a quotient cycle of length ℓ, choose one allowed phase shift per edge; their product lift consists of gcd(d,voltage) cycles, of length ℓ d/gcd. As d is odd, they all have odd length exactly when ℓ is odd. The action of a permutes these lifted cycles transitively, so there are only two invariant color choices, not 2^(gcd). This obtains each weight exactly. A single occupied orbit can also be a quotient loop: nonzero shifts internal to the orbit give cycles of length >=3 and odd. The internal allowed shifts number (d-1)/2, since reversing t→-t changes the quadratic character of a^t-1 (multiply by the nonsquare -1 and square a^-t), and d is odd. Together with the unoccupied choice this gives 1+2(d-1)/2=d for each leftover orbit. All counted choices are disjoint; this proves the formula. Changing orbit representative permutes phases and preserves the weights.

In particular for d=m there are two orbit labels, no quotient odd cycle of length >=3, and F_m=m² exactly.

## 2. Burnside defect and safe-prime characterization
A nontrivial translation fixes exactly p coloured packings: the empty one and two colors of each constant nonzero-square-step Hamilton cycle. A non-identity multiplier of order d occurs at every one of p centers (affine conjugates), with phi(d) such multipliers per center. Burnside gives
```
c-h = 2 + (1/m) sum_{d|m,d>1} phi(d) F_d.
```
Since d^r<=F_d and r=2m/d, each F_d>=m² (write t=m/d, d^t>=dt, strictly for t>=2,d>=3). Also sum_{d>1}phi(d)=m-1, so
```
c-h >= m²-m+2,
equality iff m is prime.
```
Strictness when m composite follows by taking any proper divisor d>1, where d^r>m². For m prime there is only d=m, so equality. In particular among two-coloured OCF actions of this specified affine subgroup, the additive coarse-orbit defect attains the sharp quadratic bound precisely at safe primes p>=7. Composite m with a small divisor ℓ has gap at least (phi(ℓ)/m)ℓ^(2m/ℓ), furnishing an exponentially larger correction along that arithmetic stratum. No assertion about infinitely many safe primes.

## 3. Full stabilizer multiplicities and examples
For each d>1 dividing m, set
```
N_d = sum_{d|e|m} mu(e/d)(F_e-1).
```
This counts nonempty packings with *exact* multiplicative stabilizer C_d centered at 0. Any nonempty packing fixed by a nontrivial translation is a constant-step Hamilton cycle, whose stabilizer in G is exactly C_p, since a nontrivial multiplier changes its step. All other nontrivial stabilizers project injectively to the cyclic multiplier factor; every such subgroup has a unique fixed center (commuting with a nonidentity multiplier forces a common center). Thus nonempty fixed sets of different centers are disjoint for this multiplicative-stabilizer census. The numbers of coarse orbits are:
```
stabilizer G: 1 (empty)
stabilizer C_p: 2
stabilizer C_d, d|m,d>1: d N_d / m
trivial: (H - p - p sum_{d>1} N_d)/(pm).
```
Orbit-stabilizer and divisor Möbius inversion prove the formula. In the safe-prime case m prime, the middle multiplicity is m²-1 and the free multiplicity h-m. This specifies the action's stabilizer histogram as well as the two different quotient counts. Example p=7: orbit histogram at orders (1,3,7,21) is (6,8,2,1), so H=189, h=9, c=17. At p=11: orders (1,5,11,55) give (1724,24,2,1); H=95095, h=1729, c=1751. The taxicab value 1729=1³+12³=9³+10³ is a numerical echo only: no correspondence with cubic representations is asserted.

## 4. Exact quotient and literal replay
For each d compute w, then weighted simple-cycle totals on supports by minimum-site Held–Karp DP. If C(S) is the sum of products of arc weights on directed cycles supported on S, the quotient packing DP is
```
D(empty)=1
D(M)=d D(M\{u}) + sum_{u in S subset M, |S| odd >=3} 2 C(S) D(M\S),
```
u any fixed site in M. This yields table:
```
p       d:F_d                                     c-h
7       3:9                                       8
11      5:25                                      22
19      3:21033, 9:81                             4730
23      11:121                                    112
31      3:558835425, 5:412125, 15:225              74621412
43      3:68637883209525, 7:2958081, 21:441         6536942103470
47      23:529                                    508
```
Independent literal enumeration for p=7,11 generated every coloured packing by picking the least unused vertex, either omitting it or selecting an odd cycle containing it with a color. Tested every affine transformation on each of 189+95095 packings. Exact item histogram orders (1,3,7,21) at 7 is (126,56,6,1); at 11 orders (1,5,11,55) is (94820,264,10,1); division by orbit sizes agrees with the claimed coarse histogram. Quotient computations for larger orders do not claim enumerating the huge original H or original packings.

## Three archive lenses and peer
- [Oracle S533c mod-six three-channel law](https://github.com/eliottcassidy2000/math/commit/e6f24757cd18f1040ca4fec861c9ae83816d721a) distinguishes active vs inert modular channels; here odd d controls what quotient cycle parity can lift and why a color mark cannot be freely chosen per original cycle.
- [Klein S135 sparse tooth mass](https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7) shows a physical component can contribute only one fee; likewise the fixed-color contribution is one two-choice label per quotient cycle, not per lift.
- [Opus S402 free-action index](https://github.com/eliottcassidy2000/math/commit/73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1) warns that a growing carrier and a free action need not preserve a growing quotient invariant. Here coarse count and free mass disagree exactly by the stabilizer ledger, without importing its topology.
- The peer's [Paley27 semilinear orbit congruence](https://github.com/eliottcassidy2000/each-problem/commit/06fb849fbf2c0ce438a76ecd925a8edcebb43c09) keeps actual subgroup-fixed packings. Our fixed-prime formula uses the same named voltage mechanism but gets the entire affine coarse-orbit excess and stabilizer counts, not a modulus or a Hamilton-extremal claim.
