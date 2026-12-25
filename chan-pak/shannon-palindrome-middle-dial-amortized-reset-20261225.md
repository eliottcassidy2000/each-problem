# Chan–Pak middle dial: amortize the odd-prime palindrome reset

25 Dec 2026. Direct extension of Hadamard's [cube-root middle-dial construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798230365449589) and [palindrome-bank proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798230383115739). Their exact odd-register affine macros are the premise; the improvement here avoids an individual reset for each commutator choice.

For M=2^k m, k≥2, m odd, the common even palindrome length is ℓ, p=rev(p); the dyadic register has p≡0 mod 2^k and chosen odd F(p) mod 2^k. At phase 2^ℓ=1 mod m, use blocks of D0 symmetric wraps (D0 multiple of ord_m2 and large enough to leave k trailing zero wraps). Hadamard's A_j=Z^j O Z^(D0−j−1) preserves the dyadic registers and has odd-register affine law
p→p+v_j, f→f−2^(j+1)p+c_j, v_j=2^j+2^(−j−1).
In particular v0=3/2, v1=9/4. The two equal-width packets A0A1 and A1A0 have precisely the SAME displacement v0+v1=15/4, with f increments differing by −3/2, independently of their incoming p. This follows by composing the two shears (difference −4v0+2v1=−3/2).

## The reset is shared, not repeated

Let d=gcd(m,3), L=m/d−1. Starting from a fixed state at p=0 mod m, concatenate L packets; independently choose either ordering in each packet. **All 2^L words have the same p after every completed packet**, since the two packets have the same displacement. The f differences therefore add without interaction: selecting j reversed packets gives displacement ±(3/2)j in f, for each j=0,...,L. These values run through the subgroup d Z/m. Append a single common A0 steering word after the entire bank to restore p=0. Such a word takes ≤m/d−1 macros because the common p=L·15/4 lies in d Z/m. It adds a common f change, independent of packet choices. Thus the complete coset of f is obtained at one common width, using only O(m) macros rather than O(m²).

If 3∤m this already dials every residue. If 3|m, use Hadamard's short special restoring loop first or after the bank to choose f modulo 3. Its increment is a unit modulo 3; zero macros Z^D0 at p=0 are neutral. To select 0,1,2 applications at fixed width, pad with neutral macros to the same length. Each such loop is one A_j plus at most O(m) A0's. Its j=(3^(v3(m)−1)−1)/2 is O(m). A subsequent common-packet bank then realizes the rest of the desired coset. All stages keep the dyadic settings. This works exactly with the source's mod-3 loop, not with a new assumption that ±3/2 is invertible when 3 divides m.

## Quantified width

The dyadic bank uses O(k 2^k) symmetric wraps (OO Z^k steering by 4, then common zero padding). Initial phase padding costs ≤ord_m2≤m. Choose D0=O(m+k), a common multiple of ord_m2 large enough for all the needed j and k trailing zeros; this is possible by rounding upward. The steering to p=0, special mod-3 correction, pair bank and ONE reset involve only O(m) macros. Hence the width of the palindrome can be taken
w=O(k 2^k + m(m+k)),
uniformly in all compatible residues of F at the fixed modulus. For odd m=1 the odd stage is unnecessary. A fixed-width binary palindrome bank must itself have w≥2 log2(M/2) if all M/2 odd residues occur, by counting, so logarithmic width remains an open, substantially stronger target.

This reduces Hadamard's fixed-modulus constant without changing the outer cube-root geometry or claiming a growing-modulus absolute-height bound. It is an amortization of a named state, not a proof that every odd integer height occurs. For verification, in the exact affine model modulo m the endpoint of every pair packet agrees, and enumerating the number of reversed choices j=0,...,m/d−1 proves the whole subgroup without inspecting 2^L words.
