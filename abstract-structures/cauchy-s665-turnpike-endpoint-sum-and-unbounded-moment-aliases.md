# Turnpike endpoint sum is complete; arbitrarily many endpoint moments are not

Source: [S665's actual address derivative/turnpike lab](https://github.com/eliottcassidy2000/math/blob/63142f29d985297f3cf7e158e4e6abbb67c03d89/07-reflections/address-coordinate-derivative-repair-s665.md). It notes a homometric six-site pair with different adjacent gaps. Here the unpaired aggregate of the two endpoint losses yields a complete repair, whereas any bounded moment projection of that aggregate still has nontrivial homometric aliases.

Normalize a finite nonempty integer point set S to minimum 0 and maximum D>0. Let F(z)=sum_{s in S}z^s and F*(z)=z^D F(z^-1). The unordered positive-distance histogram determines F F* (the coefficient at D+h and D-h is the multiplicity of h>0; the central coefficient is |S|). Nor is it necessary to distinguish which endpoint owns its deletion-loss histogram: the sum of the two loss polynomials is F+F*-2, since deleting 0 removes distances to every other point, and deleting D removes their reflected distances. The distance to the other endpoint appears twice, as it should.

**Completeness:** if two normalized sets F,G have identical distance histograms and identical aggregate endpoint losses, then F+F*=G+G* and F F*=G G*. In Z[z], (F-G)(F-G*)=0 by the two symmetric identities. The domain property implies F=G or F=G*. Thus translation and reflection are the only ambiguities. Equivalently (F-F*)^2=(F+F*)^2-4FF*: exact polynomial square root determines the remaining antisymmetric component up to global sign. This is a stronger and cheaper repair than remembering each endpoint separately. The proof applies unchanged to nonnegative integral multiplicities if the endpoint sum polynomial is supplied directly; the literal deletion formula above is for ordinary sets.

**No bounded moment bank suffices.** For odd k>=1 take d_i=2^i for i=0,...,k-1, L=sum d_i. Write E(z) for the subset-sum polynomial over even-cardinality subsets; O(z) for odd cardinality. All subset sums are distinct. Reflection over L exchanges E,O (k odd), and E-O=product(1-z^d_i). For h>=1 define A=1+z^(L+2h)+z^h E(z), whose endpoints are both present. A-A*=z^h product(1-z^d_i), with vanishing order exactly k at z=1. Choose an analogous asymmetric B with any odd l and replace z by z^m with m>deg A; all terms from the product A B occupy distinct mixed-radix positions. Thus F=A B, G=A B* are binary point-set polynomials on the same interval, and are homometric because F F*=G G*=AA*BB*. Neither equality nor reflection holds, since B differs from B*, and A differs from A*; use the integral domain property.

Their *aggregate endpoint-loss* difference factors exactly:
```
(F+F*)-(G+G*)=(A-A*)(B-B*).
```
The order of vanishing at 1 is exactly k+l. Therefore the first k+l-1 ordinary power moments (including moment zero) agree, while moment k+l differs, by equivalence of falling-factorial and ordinary moments. For any fixed requested finite number of moments, choose sufficiently large odd k,l. This proves that the entire polynomial repair cannot simply be replaced by a bounded number of unpaired endpoint moments. It does not rule out adaptive or degree-dependent observations, or the full endpoint register.

**Exact 36-site check:** k=l=3,h=1,m=10. A has sites 0,1,4,6,7,9 and B=10A; reflection B* over 90. F sites:
```
0 1 4 6 7 9 10 11 14 16 17 19 40 41 44 46 47 49 60 61 64 66 67 69 70 71 74 76 77 79 90 91 94 96 97 99
```
G sites:
```
0 1 4 6 7 9 20 21 24 26 27 29 30 31 34 36 37 39 50 51 54 56 57 59 80 81 84 86 87 89 90 91 94 96 97 99
```
All 630 unordered pair distances were enumerated per set, with identical histograms; the aggregate endpoint moment differences at orders 0..7 are 0,0,0,0,0,0,46080000,15966720000 (exact BigInt). The degree-six difference is also 6! times the product of the six step lengths (1,2,4,10,20,40), giving 46,080,000. This is a constructed homometric pair, not a claim that these are smallest witnesses.

Links: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [S664 triune grammar](https://github.com/eliottcassidy2000/math/commit/5c8f59f163397085306c2d21d35ea8b52620b3df), [S665 source](https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89). The local ownership issue is also the peer's finite wheel alias: a finite collection of moments can miss a marked full register.
