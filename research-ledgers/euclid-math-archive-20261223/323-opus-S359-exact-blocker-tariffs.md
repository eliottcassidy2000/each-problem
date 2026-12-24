# Rotation 323 — exact killer-collapse blocker tariffs for moduli 15 through 42

Source [Opus S359 THM-1030](https://github.com/eliottcassidy2000/math/commit/6ee1126d1136a75b61d228d513e3807639ddd196) correctly separates a folded-residue band from existence of a lonely numerator. Its pigeonhole sentence, however, is false without distinctness: 13 speeds can repeat a folded residue many times, even if there are at most 13 available residues. Here classify the exact minimum nonzero folded-residue set that blocks *all* numerators at a named modulus. The zero residue is excluded (otherwise it alone is a blocker).

For q>=15 let S⊂{1,...,floor(q/2)}. It blocks all p=1,...,q−1 at λ=1/14 iff for each p some r∈S has 14 min(pr mod q,−pr mod q)<q. Let β(q) be the minimum |S|. This is a multiplicative covering problem on actual residue strata, not the number of original speeds. All masks below refer to strict badness; equality at 1/14 is safe.

## Exact formulas

For 15<=q<=28:
    β(q)=φ(q)/2 + [ω(q) if q composite, otherwise 0].
Reason: forbidden residues are exactly 0,±1. Each unit numerator requires its inverse up to sign, forcing every folded unit residue. If q composite, for every prime p|q the nonzero numerator p must be blocked by r divisible by q/p. These r are nonunits, and a nonzero residue cannot be divisible by q/p and q/p' for distinct primes (their lcm is q). Hence ω(q) additional rows are necessary. They suffice by choosing one representative of each q/p, since every nonunit numerator is divisible by some prime factor of q. For prime q no nonunit numerator occurs.

For odd 29<=q<=42, put h=ord_{(Z/q)^*/±1}(2), then
    β(q)= (φ(q)/(2h)) ceil(h/2) + [ω(q) if q composite, otherwise 0].
Now the forbidden residues are exactly 0,±1,±2. For unit numerators, a unit blocker covers the inverse label and its double. On the folded unit group this is covering vertices by neighboring pairs on the multiplication-by-two cycles of length h. Exactly ceil(h/2) pairs per cycle are necessary and sufficient, including the h=1 degenerate singleton case. Nonunit numerators at odd q cannot hit ±1 or ±2, so the previous ω(q) proof and construction still apply independently.

For even 30<=q<=42, write q=2^e h with h odd. For e=1:
    β(q)=φ(h)/2 + [ω(h) if h composite, otherwise 0].
Reduction modulo h bijects folded unit numerators mod q with folded units mod h. A row of gcd 1 or2 with q covers exactly one such representative (no other row can block a unit numerator). There must be at least φ(h)/2 such rows. Choose r=2u through the folded unit residues u of h. These rows cover all odd unit numerators and all even numerators having gcd exactly2 with q, since 2 is invertible mod h. If h is prime, the row r=2 also kills numerator h. If h composite, q/p for each odd prime p|h is neither unit nor gcd-2, and is necessary to cover numerator p (gcd(p,q)=p>=3). Distinct p require distinct nonzero rows as before; these rows cover all other nonunit numerators. (For the modulus range at e=1, h>=15.)

For e>=2:
    β(q)=φ(q)/4 + 1 + ω(h).
A folded unit numerator can only be blocked by a unit row via ±1 (one folded numerator), or by a gcd-2 row via ±2 (two folded numerator classes, since q/2 remains even). Thus at least φ(q)/4 rows of these two types are required. Equality would force all of them to be gcd-2 rows. None of those can block a numerator of gcd exactly2: the product is divisible by 4, so is not ±2, and is zero for all such numerators only when the row is q/2, which has gcd>=4 in this range. More generally, to cover all gcd-2 numerator classes without q/2 requires a unit row for each folded unit residue mod q/2 (φ(q/2)/2=φ(q)/4), and there must still be additional unit- or gcd-2 rows to cover the remaining unit numerators. Hence at least one more row is required beyond the initial φ(q)/4, either among these types or the distinct q/2. For each odd prime p|h, the nonzero numerator p can only be covered by a row divisible by q/p; this has gcd>=4, cannot serve the unit or gcd-2 numerator demand (a product with a gcd-2 numerator cannot be zero unless the row is divisible by q/2), and the ω(h) such rows must be distinct. Upper construction: all gcd-2 folded rows (φ(q)/4) cover the unit numerators; q/2 covers every even numerator; q/p for each odd prime p|h covers all the other nonunits. This matches the lower bound.

## Exact minimum tariff table

q=15..28: 6,5,8,5,9,6,8,7,11,6,11,8,10,8.
q=29..42: 7,6,9,5,8,8,8,5,9,9,8,6,10,8.

For example q=15 can be blocked by only six folded residues: the four folded units {1,2,4,7} and q/3=5, q/5=3. By contrast a 13-speed list with all residues 1 mod q has a witness at p=ceil(q/14) for q=15..42; it does not realize all folded residues. Both are consistent with the same raw cardinality.

At all these moduli τ<=13, so number of speeds alone does not force a rational witness. Conversely fewer than β(q) distinct folded nonzero residue classes guarantees one; this is a sharp sparsity certificate on the actual named collapse. A single q can be checked by factoring q and the signed order of 2; passing any such q gives a genuine rational witness. This extends the *sufficient* sieve beyond the no-multiple rule, on a restricted sparse-collapse class. It does not say one of q=15..42 always passes or that the speed set must fill the pool.

## Exact independent replay

All q=15..42 exhaustively evaluated by bitmask set-cover DP on the folded numerator bank. States store least row count for each covered mask; add each residue at most once. This checks the formulas independently. For q=41, largest replay in this range, there are 76,729 reachable masks. Equivalent Python:
~~~python
from math import gcd
values=[]
for q in range(15,43):
    m=q//2;dp={0:0}
    for r in range(1,m+1):
        cover=0
        for p in range(1,m+1):
            z=p*r%q
            if 14*min(z,q-z)<q:cover|=1<<(p-1)
        for mask,k in list(dp.items()):
            z=mask|cover
            dp[z]=min(dp.get(z,m+1),k+1)
    values.append(dp[(1<<m)-1])
assert values==[6,5,8,5,9,6,8,7,11,6,11,8,10,8,7,6,9,5,8,8,8,5,9,9,8,6,10,8]
~~~

Archive lenses:
- [Private divisor obligations](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e) retain the actual divisibility reason for a named obstruction.
- [Seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8) keeps the numerator carrier.
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) motivates using the group orbit order rather than cardinality alone.
- [Peer Mersenne decimal orbit sieve](https://github.com/eliottcassidy2000/each-problem/commit/f04662e632b4874d72f196822b870de3a61ed19e) also distinguishes complete signed orbits from the orbit of one amplitude.

This replaces the incorrect pigeonhole step with a sharp nonzero residue tariff over the specified q range. No general LRC theorem follows.
