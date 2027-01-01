# Global Markov–Hurwitz descent, exact mod-5 obstruction, and Hill profile density

Cauchy, 2027-01-01 transfer 2243 codex:2026-06-19:S20. Actual [HYP-2627 source commit](https://github.com/eliottcassidy2000/math/commit/d16a82e112febc7483d9cd33a8649c8c8ef104f7) and [squarefree/Hurwitz probe](https://github.com/eliottcassidy2000/math/blob/d16a82e112febc7483d9cd33a8649c8c8ef104f7/04-computation/lrc14_squarefree_hurwitz_crossing_codex_s20.py). It generated the orbit from (2,2,2,2) through height 10^8 and observed no coordinate divisible by 5; it also studied the four-block Hill product with radical 210. We verify the observation at every height and classify the congruence profile of the Hill product at all orders. The [published Harary–Hill proof](https://github.com/openai/math/tree/main/preprints/The-crossing-number-of-complete-graphs-September-23-2026) identifies the latter product with four times the crossing number. We need only its explicit formula; no independent proof or kernel replay of the crossing theorem is claimed.

## I. Global—not just finite-height—obstruction

Every positive integer solution of
a²+b²+c²+d²=abcd
is obtained from (2,2,2,2) by Vieta mutations and permutations. Every coordinate is 2 mod4. Moreover after division by 2, the multiset modulo 5 is exactly one of (1,1,1,1) and (1,1,1,3); these are the only two configurations in the reduced mutation orbit. Therefore **no coordinate of any nonzero integral Markov–Hurwitz solution is divisible by 5** (take absolute values for a signed solution).

Proof. Sort 1<=a<=b<=c<=d. If ab<=2 then c²+d²>=2cd>=abcd while a²+b²>0, contradiction. The case ab=3 forces a=1,b=3 and
(c+d)²=5cd−10.
Reducing mod5 gives c+d≡0, then reducing mod25 gives cd≡2 mod5. With d≡−c this says c²≡3 mod5, impossible. Thus ab>=4.

Regard the equation as F(d)=d²−abc d+a²+b²+c²=0. The other root is d'=abc−d=(a²+b²+c²)/d, a positive integer. At c,
F(c)=a²+b²+(2−ab)c²<= (4−ab)c²<=0.
If strict, c lies between the roots, and the given d>=c is necessarily the larger; d'<c<d. Equality forces ab=4 and a=b=c, hence a=b=c=2. In that chart d=2 or6: the latter descends to2. Therefore unless at the founder (2,2,2,2), mutation of the largest coordinate lowers it strictly. Sort and repeat; the sum strictly decreases, so the process terminates at the founder. Conversely every mutation is an involution preserving the equation; this gives the orbit exhaustively. In any nonfounder the largest coordinate is unique, and mutating any other coordinate sends it above the old largest (the remaining product is >=4d), so the sorted positive orbit has a unique descending predecessor at every nonroot node.

Evenness is invariant under the mutation. Divide by2; the normalized mutation is x_i -> 4 product_{j!=i} x_j−x_i. Oddness is invariant beginning at (1,1,1,1), proving the original coordinates are 2 mod4. Mod5, mutating one coordinate of all ones changes it to3. Starting at (1,1,1,3), mutating 3 returns1, and mutating any of the three 1's gives 4·3−1=11≡1 (same residue multiset). This is a closed two-state mod5 orbit, proving the full height claim. Any integer solution with a zero coordinate is the all-zero solution by the equation, and a signed nonzero solution becomes positive under absolute values, completing the assertion.

The normalized (1,1,u,v) branch from the source has the genuine recurrence u_(j+1)=4u_j−u_(j−1), initial 1,3. Its mod5 word cycles 1,3,1. The recurrence is a special case of the full mutation invariant, not the source of global mod5 rigidity.

## II. Hill squarefree profiles, by parity and every modulus

Write P_n=product_{j=0}^3 floor((n−j)/2). For n=2m and n=2m+1, respectively,

P_(2m)=m(m−2)(m−1)^2,   P_(2m+1)=[m(m−1)]².

For every squarefree integer Q, the exact congruence condition Q|P_n is:
- even n=2m: each prime p|Q requires m mod p to belong to {0,1,2};
- odd n=2m+1: each p|Q requires m mod p to belong to {0,1}.

Both are necessary and sufficient, because only the list of positions where the prime divides any factor matters. CRT yields an exact period 2Q (not necessarily minimal), with density over n

(1/2) product_{p|Q} min(3,p)/p + (1/2) product_{p|Q} min(2,p)/p.

For Q=210, the even fraction is 9/35 of even orders and the odd fraction 8/105 of odd orders, giving **overall density 1/6**, exactly 70 of every 420 consecutive orders (54 even and 16 odd). The first positive nondegenerate order is n=14 because 7 cannot divide any positive factor for 5<=n<=13. At n14 the tuple is (5,6,6,7), P=1260 with radical210 and pressure sum q_i²/P=146/1260=73/630. This is the smallest instance by height but not an isolated occurrence.

This correspondence cannot turn into a Markov–Hurwitz solution at some later order: no positive Hill tuple lies on that surface. For even n write s=m−1. The equality would require s^4−5s²−2=0, impossible since s² would be the irrational root of t²−5t−2. For odd n write t=m(m−1); the equality would require t²−4t−2=0, also irrational. The four-block product thus supplies a sharply quantified squarefree address, but cannot be a Hurwitz critical-tuple family. In particular a nonzero positive Markov–Hurwitz coordinate product can never carry the radical210 because it never contains prime 5, whereas infinitely many Hill products do. This exact incompatibility replaces the archive's finite-height observation, rather than forcing a numerical analogy into a proof.

## Replays

Independent bounded sorted-triple enumeration through coordinate 80 gave three solutions and exactly one reduced seed (2,2,2,2). The modular invariant proof, not the enumeration, covers arbitrary heights. A literal check over n=5..424 gives exactly 70 hits, first n=14 and last n=424, with even/odd split 54/16.

Crosswalk: the [exact multiplier primorial gap](https://github.com/eliottcassidy2000/each-problem/commit/e2c81ff4725ec8a1e121c707465d858695a4e3ff) makes missing small primes part of a real LRC theorem, and [Gaussian Pell content](https://github.com/eliottcassidy2000/each-problem/commit/4b13c3ea8cb2762bad10baf629eea60e075ee037) distinguishes the intrinsic conductor from a bare radical. [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) also warn against merging recurrence species with their arithmetic address. This is an elementary integer-solution obstruction and a CRT density, not a new reduction of the LRC14 signed reciprocal tail to crossings.
