# Reverse singleton port: a four-bit cycle ledger, not complete covers alone

For the reverse-singleton case of the [two-port transfer](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6), let A have a≡2 mod 4 vertices and B be a singleton. Write h=H(A), f=F₂(A), g=F₃(A). The output has
`H_out=65h+94f,  F₂(out)/4=W=−77h+488f+341g.`
We give exact tests for valuations 6 through 9 of F₂(out). Complete-cover parity contributes to the last of these tests, but does not even determine the first one.

## Expand the physical occupied-size coordinate

For each nonempty packed set of odd cycles write c for its cycle count, L for its occupied size, and d=(L−c)/2. Define
- U=Σ 2^(c−1)d over all such packs;
- V=Σ d(d+1) over single cycles;
- O=count of directed (a−1)-cycles;
- P=count of complete covers by two odd cycles.

Assume a≥6 even. In the color specialization a pack contributes 2^c q^(a−2d). At q=2 its exponent is a−L+2c. The only exponents below 5 are 3 for one (a−1)-cycle and 4 for a complete two-cycle pack; the empty pack contributes 2^a. Thus f≡8O+16P mod32. At q=3, use
`9^(−d) ≡ 1−8d+32d(d+1) (mod 256).`
After multiplying by 2^c, the quadratic term vanishes for c≥2 since d(d+1) is even. As h=Σ2^c, we obtain
`g≡3^a[h−16U+64V] (mod 256).`
Substituting gives the explicit ledger
`W ≡ (341·3^a−77)h − 16·341·3^a U + 64·3^a V + 64O + 128P  (mod 256).`
The coefficient of the V term can use 1 in place of 341 modulo 4. The last term isolates the role of full covers: every smaller modulus misses that term, while the earlier terms can already branch.

In particular W≡16 mod32, equivalently v₂(F₂(out))=6, iff U is even for a≡2 mod8 or U is odd for a≡6 mod8. Mod 2 this U counts directed cycles whose lengths are 3 mod4. There are two strong six-site modules with the same h=37 and the *same complete-cover count* P=2, whose valuations nevertheless split:
    
| outgoing masks | f | g | F₂(out) | v₂ |
|---|---:|---:|---:|---:|
| [34,24,43,17,5,26] |376|2061|3533760|6|
| [30,52,56,34,40,1] |352|1917|3290496|7|

Here U mod2 is respectively the parity of seven or six triangles. Counts follow by literal subset path DP for h,f,g, and enumeration of complementary directed triangle pairs for P.

## Excluded size bands

Since H_out is odd, normalization would require ratio exactly 2^j with j=v₂(F₂(out)). The literal cut inequalities f≥(a+1)h and g≥(a+2)f/2 give
`F₂(out)/H_out ≥ [(3316+682a)(a+1)−308]/[65+94(a+1)].`
The right side increases in a (each parameter in the positive linear-fractional bound increases it). At valuations j=6,7,8,9 it exceeds 2^j for all a≡2 mod4 starting respectively at a=6,14,34,70. The transitive pair a=2 was already excluded by the exact starting calculation. Thus these four low-valuation branches have explicit finite size limits. Valuation ≥10 remains open; no conclusion is made for all reverse modules or the full normalization conjecture.
