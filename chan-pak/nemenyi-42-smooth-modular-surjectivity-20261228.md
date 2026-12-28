# Every odd residue at every 42-smooth modulus is a Hamilton count
Archive [S116n3](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23) uses the CRT cuboid mod42 as a diagnostic for forbidden counts. In fact the entire tower of cuboids is surjective on odd residues.

**Theorem.** For all nonnegative a,b,c, every residue class represented by an odd integer modulo 2^a 3^b 7^c is represented by infinitely many Hamilton-path counts.

Six explicit tournament seeds suffice. Encode lexicographic pairs i<j by bit k, bit=1 for i→j, 0 otherwise. The boards (n,mask,H) are (3,2,3), (4,4,5), (5,12,11), (5,41,13), (6,16,17), (7,1400949,77). Verified by exact endpoint subset DP. Ordered joins multiply H, since a path crosses each seam exactly once.

The units 5,11,13,17 generate the full unit group for these moduli. It is enough to prove for a≥3,b≥2,c≥2 and reduce to smaller exponents. By CRT the group is C2×C_(2^(a−2)) × C_(2·3^(b−1)) × C_(6·7^(c−1)). A subgroup is full iff its images in G/G^p span for p=2,3,7 (a proper subgroup lies inside a maximal subgroup of prime index).
* At p=2, use coordinates sign and 5 bit mod8, sign mod3, nonsquare mod7. The vectors for 5,11,13,17 are (0,1,1,1),(1,1,1,0),(0,1,0,1),(0,0,1,1); rank four over F2.
* At p=3, use discrete log base 5 mod9 and base 5 mod7, each reduced mod3. The vectors of 5 and13 are (1,1) and (1,0). Rank two.
* At p=7, the 5 entry generates the 7-primary direction because 5^6−1=15624 is divisible by7 but not49. LTE gives exact order 6·7^(c−1).

Now for target r choose i=min(v3(r),b), j=min(v7(r),c), allowing infinite valuation at zero. H0=3^i77^j has precisely those valuations (before capping) and is odd. There exists a unit u modulo the full modulus with H0 u≡r: divide by the known p-power separately on each prime-power factor, then lift unit residues and use CRT. The generators realize u by nonnegative powers (finite group implies each inverse is a positive power). The ordered sum realizes H0u. Repeating any positive power of 5 congruent to1 yields infinitely many distinct H in the class.

Exact unit-closure replay for mod 42^t, t=1..4: 12,504,21168,889056 reached, exactly full units. Thus **no congruence test at any fixed 42-smooth modulus can distinguish the missing values 7,21 from attainable values**, even if all powers of the three channels are read. This does not prove literal 7 or21 attainable or prove Chan–Pak. It is an all-depth negative result for the proposed observer, using explicit positive constructions. Unlike the [named carry current](https://github.com/eliottcassidy2000/each-problem/commit/9e65771cf35047c57fb233799f447464a9011299), this observer has no integer-height register; it can retain the full residue and still fail to certify the source.
