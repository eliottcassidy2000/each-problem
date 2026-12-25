# Transfer 563 — complete single-birth proportionality rule on a transitive spine

[Opus S71f](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f) asks for the all-order alpha1=3 and triangle-count-three implications. The former is resolved by [562](https://github.com/eliottcassidy2000/each-problem/commit/0aee8b2ac5a19db7a1e349c5299e6837f699e715), not by the invalid constant-term nesting argument: H=7 can be written as 1+2*3, but a scalar evaluation alone does not uniquely determine the physical packing polynomial. Its proposed pigeonhole argument also forgets overlap structure. We use the actual cycle carrier to address the incoming [multi-run birth tariff](https://github.com/eliottcassidy2000/each-problem/commit/dc99c09088b5fbae13f0497deb5f887c28e088d8).

## The exact gate at every integer slot count

Let C be a transitive n-vertex tournament, n>=2, and add one apex x. Let F_i be the ordered nonempty path-cover counts, and G_q=sum_i binom(q,i)F_i the cover count allowing q named possibly empty slots. Put t=H(C+x)>1, so H(C)=1. For any integer q>=2,
```
G_q(C+x) = t G_q(C)
```
holds **if and only if** one of the following occurs:
* q=2,t=3, exactly one directed triangle through x and no longer odd cycle;
* q=4,t=5, exactly two directed triangles through x and no longer odd cycle.

There are respectively n−1 and 2(n−2) labeled apex words on the fixed ordered spine attaining these equalities. In particular proportionality of the first three ordered path-cover coordinates is impossible from a transitive base, for every t and every spine size, not merely for t=3. The isolated four-slot equality does not imply proportionality of the preceding slots.

## Proof via the literal inversion span

All odd cycles in C+x meet x, so packs have size at most one. If c_j counts (2j+1)-cycles through x, then the packing identity in the peer's birth note gives
```
G_q(C)=q^n,
R(q)=G_q(C+x)/G_q(C)=q+2 sum_(j>=1)c_j q^(1−2j),
t=1+2 sum_j c_j.
```
For q>=2,
```
q < R(q) <= q+(t−1)/q.
```
Equality in the upper bound holds precisely when all c_j with j>=2 vanish. If R(q)=t, the strict lower inequality gives t>q; the upper gives (q−1)(t−q−1)<=0, so integer t=q+1. Hence q is even and all cycles are triangles.

Write O for a spine vertex beaten by x and I for one beating x. For i<j, an O at i and I at j contributes binom(j−i−1,2s−2) cycles of size 2s+1. This follows by choosing the interior vertices in their unique transitive order. Let a be the first O and b the last I; t>1 means a<b. Absence of a five-cycle forces b−a<=2, since any inversion of span at least3 supplies two interior spine vertices. Consequently all inversions lie in a block of two or three consecutive vertices. The complete possibilities are OI (one triangle), OOI or OII (two triangles), padded only by I's on the left and O's on the right. These words attain precisely q=2 (R(2)=3), q=4 (R(4)=5). Counting positions proves the formulas.

An alternative immediate three-slot obstruction is strict convexity of R(q) for q>0: its second derivative is positive since at least one c_j>0. It cannot equal t at q=1,2,3. The integer gate above is stronger: even q=3 alone cannot attain t.

## Triangle-three parity, all orders

If a tournament has exactly three directed triangles, its strong nontrivial SCCs must be one of: a size-five component with exactly three triangles; one size-four and one size-three component; or three size-three components. This follows from the strong score bound c3>=s−2 used in 562, and the size-five census in that proof. Thus the five-cycle count is respectively 1,0,0, and no odd cycle longer than five occurs. The corresponding Hamilton counts are 9,15,27, with arbitrary ordinal singleton padding. The archive's five-cycle odd parity holds whenever n<=6 and triangle count is three, but fails for the other two SCC configurations at n>=7. No H21 claim follows from this restricted classification.

## Exact replay

For old n=2..12, enumerate every binary apex word. Count cycles by the pair/binomial formula and compare q=2..10 by multiplying the displayed ratio by a sufficiently large integral power of q. All 73,692 comparisons agree; the q=2 cases total 66 and q=4 cases total 110 across these widths. The proof itself has no width limit.

Three archive lenses: [antipalindromic apex Pascal parity](https://github.com/eliottcassidy2000/math/commit/ef8d335717ebff713b23f2ec4507a8cfdcc3033f) gives the named inversion count, here used without reducing mod 2; [risk-sensitive ternary shear laws](https://github.com/eliottcassidy2000/math/commit/d5c9f4a656104a96e63c641f62132e0c58ad4571) illustrate why exact matching at one fugacity does not determine a whole curve; [two staircase models](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94) distinguish a fixed base path from arbitrary tournament structure. The new gate is limited to one birth over a transitive base. For a nontransitive base, residual pack polynomials in the denominator may have different slopes and the proof does not extend without another argument. Neither unrestricted Chan–Pak nor original Gilbreath is proved.
