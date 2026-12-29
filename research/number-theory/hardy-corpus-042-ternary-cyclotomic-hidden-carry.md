# C042: repeated ternary cyclotomic refinement creates a growing, non-square-zero hidden carry

Read the full C042 (lines 20501–21000; corpus SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The segment links triangular group deficits 1/12,1/30,−1/42, exact prime-gap inadmissibility, multiplicity versus cumulative phase, and base x→x³ refinement of the three-coordinate decimal chart. Here is the exact ring obstruction and its addition, multiplication and exponentiation calculus at arbitrary depth. This does not infer primality from encoding.

Start at even integer x≥2, x_j=x^(3^j), M_r=x_r(x_r−1)(x_r+1). Instead of reading the final three independent moduli, split both end coordinates recursively and read the whole factor bank

    x_r, x−1, x+1, Φ3(x_j), Φ6(x_j) for j=0,...,r−1.

Their product is M_r. Factors of one are permitted and carry no state. The new factors are x_j²+x_j+1 and x_j²−x_j+1. If 3|x the entire bank is pairwise coprime; it is lossless. Otherwise let σ∈{−1,+1} be x mod3 and a=v3(x−σ)≥1. Then the bank has exactly r hidden ternary digits, all on the σ rail.

## 1. Exact arithmetic gluing and hidden ideal

At primes p≠3, any two same-rail factors are coprime: if an earlier factor vanishes mod p then a later x_j is σ mod p on that rail, and the later cyclotomic factor equals 3 mod p. The opposite rails divide the coprime odd integers x_r−1 and x_r+1, and x_r is coprime to both. At p=3, directly expanding x_j=σ+3z proves each new factor on that same rail is precisely divisible by3, not9; the other rail is prime to3. Thus the base factor has depth a and the product's 3-depth is a+r. All the new same-rail mod-3 residues must agree with the old base residue mod3. These r compatibility equations are sufficient by CRT at other primes and the fixed base residue modulo3^a.

The lcm of the factor bank is L=M_r/3^r. The reduction map from Z/M_r to the joint bank has image of size L and exactly 3^r lifts per image point. Write M_r=3^(a+r)N, gcd(N,3)=1. Under CRT the invisible ideal I corresponds to 3^a Z/3^(a+r) × {0}. It has additive group Z/3^r, and

    |I^s| = 3^max(r−(s−1)a,0), s≥1,
    nilpotence index = 1+ceil(r/a) if r>0.

Indeed I^s=3^(as) times the local factor. Thus at a single refinement the seam is square-zero, but after r>a hidden-hidden multiplication no longer vanishes. This is a genuine higher-order interaction, not r independent CRT sheets. For example x=2 has a=1 on the plus rail: one refinement has square-zero kernel; two refinements already have nonzero I² of size3 and I³=0. This differs from the archive's single-prime-sheet square-zero port model in a precise way.

## 2. Additive and multiplicative carry

The visible residue determines the local low part u∈[0,3^a); write the complete local residue y=u+3^a h with h∈Z/3^r. For pair (u,h),(v,j), the next hidden digits are exactly

    h_add = h+j+floor((u+v)/3^a) mod3^r,
    h_mul = floor(uv/3^a)+u j+v h+3^a h j mod3^r.

Low parts are the respective ordinary residues modulo3^a. The other CRT coordinates keep their usual operations. The formulas follow by direct multiplication with canonical carries. When r<=a the quadratic hidden interaction is zero; otherwise it is essential. Minimal extra storage is exactly r ternary digits by fiber cardinality, and one residue modulo3^(a+r) together with the other bank marks is sufficient.

## 3. Exact power observer

For a positive integer exponent e, fix the low residue u. If u≠0, put t=v3(u)<a. Every lift is a unit after removing 3^t. For any two *distinct* lifts y,z, their normalized units agree mod3, and the odd-prime lifting-the-exponent identity gives

    v3(y^e−z^e) = v3(y−z)+(e−1)t+v3(e).

In particular writing b=(e−1)t+v3(e), two hidden labels produce the same power modulo3^(a+r) iff their difference is divisible by3^max(r−b,0). Exactly 3^max(r−b,0) distinct powers are possible, with equal fiber sizes 3^min(r,b). For low units (t=0) the collapse is controlled solely by v3(e), irrespective of how many factors have appeared. Exponentiation by an exponent coprime to3 preserves the entire hidden unit register. Multiplying the low residue by itself is not enough to recover it.

For u=0 write y=3^a h and k=r−(e−1)a. If k≤0 all powers are zero. Otherwise the number of distinct powers is

    1 + sum_(t>=0, et<k) [2·3^(k−et−1)]/gcd(e,2·3^(k−et−1)).

Indeed the h=0 or high-valuation sector maps to zero; for valuation t with et<k, the remaining unit power map modulo3^(k−et) has image size equal to the cyclic unit group order divided by its gcd with e. Different t give different output valuations. This supplies the exact power-image cardinality in the nonunit zero-low sector as well. The finite factor bank may lose many hidden digits under a power operation; their loss is not the same as compositeness.

## Checks and source bridges

75 exact product/lcm factor banks for even x≤30 and r≤4; 7,200 exact power-image comparisons at 1≤a≤4,1≤r≤5, every low residue and e=1,...,12; 73,710 exact local multiplication carries (a≤2,r≤3). For replay use integer gcd/lcm, enumerate hidden h=0,...,3^r−1, count distinct pow(u+3^a h,e,3^(a+r)) and compare the explicit formula. All agree.

Three archive roots: [THM-4000's centered split cubic](https://github.com/eliottcassidy2000/math/blob/e4dd18a76988c58df27d7b2cfae2552fe7c6bb3f/01-canon/theorems/THM-4000-centered-base-split-cubic-observer-and-tripotent-crt-atlas.md) precisely separates integral samples from residue-only observers; [single-prime-sheet gluing](https://github.com/eliottcassidy2000/math/blob/e4dd18a76988c58df27d7b2cfae2552fe7c6bb3f/05-knowledge/results/cyclic_seam_prime_sheet_gluing_and_hidden_ideal_20261212.md) has square-zero invisible ideal, in contrast to this multi-refinement tower; [Fermat/Bott/decimal certificate interfaces](https://github.com/eliottcassidy2000/math/blob/e4dd18a76988c58df27d7b2cfae2552fe7c6bb3f/05-knowledge/results/fermat_bott_simplex_pollock_20261209.md) isolate information lost under prime-factor sign projection. [Lagrange's two-mark local pairing](https://github.com/eliottcassidy2000/each-problem/commit/53d75ef508438f6a419cf557c6a3842700e422cb) similarly needs higher primary precision to distinguish a multiplication-derived phase. The next test is whether an identical tower of marks survives a group-ring or tournament construction with a true product action. This is ring-valued reconstruction, not absolute-shtuka descent or a proof of Fermat prime finiteness, Gilbreath, or Pollock.
