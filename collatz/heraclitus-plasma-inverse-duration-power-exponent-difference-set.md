# Plasma inverse-duration extremizers on powers: exact infinite exponent clock and 209 difference density

Dec 24 2026. Source [introduction L2321–2540](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L2321-L2540) read: word values distinguish reach-1/other cycle/escape, digits and parity rows can have asymptotically independent short blocks despite deterministic bijection, three prescribed translates and cube averages, inverse-duration maximum. The detailed [inverse_duration.tex L528–665](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_duration.tex#L528-L665) was also read, including the forced class at the rational 67/736 target, and its reduction to a two-cycle over denominator 23. We use the source's rank_equality theorem **as a premise** for interpreting the congruence; all arithmetic below is independent.

Let E_k be the unit target class for equality 2H_n=5n+12 at n=8+2k:
```
2^(5k+3)(736y−67) ≡ −13·3^(2k+3) mod 3^(2k+9).
```
Write y_* = 67/736. The class consists of exactly one unit residue y_k mod 3^(2k+9). All y_k≡7 mod9, and v3(y−y_*)=2k+3 exactly inside E_k. Thus distinct k have disjoint target classes, with Haar/natural density among units of union Σ 1/(2·3^(2k+8))=1/(16·3^6)=1/11664. To justify the infinite natural union: the whole tail k>=K lies in the single congruence y≡y_* mod3^(2K+3), so its upper density tends to zero. No independence assumption.

## Fixed exponent and fixed base, opposite directions

For any fixed positive exponent e, A^e can belong to any E_k **iff** 3∤e and A is a unit in the correct root residue(s). If 3|e it is impossible already mod9. Otherwise the cyclic group mod3^(2k+9) has exactly gcd(e,2) roots of y_k (all principal units have order a power of 3, and exponent e is coprime to 3). Restrict A odd. Each class has exactly one odd representative modulo twice the odd modulus. Thus among unit bases the union density is gcd(e,2)/11664, or zero if 3|e; the same tail argument applies by the root count.

Fix instead an ordinary positive unit A. There are powers meeting E_k for EVERY k iff v3(A²−1)=1. Necessity: any such power has residue 7 mod9 and exponent coprime to3; if A²≡1 mod9 its powers cannot achieve 7. Sufficiency: when v3(A²−1)=1 (2/3 of unit bases), the order at modulus 3^j for j>=2 is c·3^(j−1), where c=1 if A≡1 mod3, c=2 if A≡−1 mod3. This follows by the binomial valuation lift (LTE). Its cyclic image contains every principal unit. Hence for every k exactly one exponent lane e≡e_k(A) mod L_k, L_k=c·3^(2k+8), always with e even if c=2 and 3∤e. Distinct lanes are disjoint because their targets are. Their infinite union S_A of positive exponents has density
```
dens(S_A) = 1/(c·8·3^6) = 1/(5832c).
```
For ineligible A the union is empty. The tail has a single exponent envelope: A^e≡y_* mod3^(2K+3), density 1/(c·3^(2K+2)). Among uniform unit A and natural integer e, averaging the conditional densities in either order gives exactly 1/11664 for these congruence marks. These are not independent completed Collatz basin marks.

## The full exponent difference set, with no finite height bound

For eligible A, the residue classes of the unique principal-unit logarithm of y_* determine a consistent 3-adic exponent e_*. For sign −1 take the even lift; LTE gives exactly
```
v3(e−e_*)=2k+2 for e in lane k.
```
Equivalently compare powers directly using v3(A^e−A^f)=1+v3(e−f) whenever the sign guard is satisfied. If two hits have unequal k,j, then v3(e−f)=2 min(k,j)+2. If they have equal k, then e−f is divisible by L_k. Thus exponent gaps with v3=0,1,3,5,7 are impossible among ANY two distinct hits. This proves strong anticorrelation at fixed offsets in the source's sharp-duration marker.

We can compute the entire difference set S_A−S_A (in Z, then natural density on positive integers). Same-lane differences include all multiples of L_0 and any same-lane difference is such a multiple. For k<j the differences form exactly one progression modulo L_k since L_k divides L_j, with both signs available. For j>=k+3 the deep exponent satisfies e_j≡e_* mod3^(2k+8) and the same parity as required, so all j>=k+3 give the same progression modulo L_k. The cases j=k+1 and j=k+2 give two other progressions: these three residues are distinct because their differences have valuations 2k+4 and 2k+6 strictly below 2k+8. Their negatives are disjoint because the first nonzero trit has opposite sign at valuation 2k+2. Thus at each k we obtain exactly SIX two-sided residue classes of difference modulo L_k, each with valuation 2k+2. When k>=3 these are already contained in the same-lane multiples of L_0 (also respecting parity if c=2). For k=0,1,2 they are disjoint from each other and from L_0 multiples. Therefore the difference set is actually periodic, with period L_2=c·3^12, and has **exact density**
```
1/L_0 + 6/L_0 + 6/L_1 + 6/L_2
= (7+6/9+6/81)/(c·3^8)
= 209/(c·3^11).
```
In particular the density is 209/177147 or 209/354294 depending on the sign rail. This is an exact numeric echo of 209 produced by two-sided shell arithmetic, not by fitting constants. The finite periodic word consists of 627 occupied residues mod 3^12 (or 627 mod2·3^12). A fixed base's infinitely many distinct extremal depths have a FINITE difference observer, despite the underlying exponent set being an infinite sparse collection. No implication about whether any of these starts or targets escape or attain arbitrary first-visit heights.

## Exact checks

For each odd 5<=A<100 prime to3 and v3(A²−1)=1, and k=0..6, lift the unique exponent one trit at a time. Check all pair valuations, and the six distinct differences for k=0..2. 682 exact tests. Example A=7: e_0=3847 mod6561, e_1=18382 mod59049, e_2=490693 mod531441. A=5: e_0=12314 mod13122, e_1=6662 mod118098, e_2=597476 mod1062882. Both signs have distinct actual lanes and the same normalized difference shape. Finite tests do not supply the infinite proof above.

Three fresh archive roots: [THM-4257 fixed-prime factorial exponent-orbit compiler](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/01-canon/theorems/THM-4257-fixed-prime-exponent-orbit-density-one-compiler.md#L1-L90) keeps low-suffix preservation separate from all-height factorial success; here exactly one exponent lane per ternary target, no convergence inference. [Weil's short full-period Erdos #25 envelopes](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/weil_erdos25_deterministic_short_full_period_envelopes_20261211.md#L1-L75) show why uniform tail domination needs a full period: here the entire deep tail has a single prefix envelope. [THM-2225 dyadic critical-run fair extraction](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/01-canon/theorems/THM-2225-dyadic-critical-run-extractors-and-cyclic-checksum-shell-bisection.md#L1-L80) separates first critical shell from arbitrary stopping; here the exact first nonzero trit distinguishes each k. Lagrange's one-shore 4/5 power lane theorem gave the motivation to reverse the sampling direction: fixed base, varying power. These are congruence markers, not the source's completed power-pattern theorem.
