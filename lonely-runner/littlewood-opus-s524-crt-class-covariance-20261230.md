# Transfer 1764 (Opus S524): exact CRT pair-class covariance, sign and scale

Source [S524](https://github.com/eliottcassidy2000/math/commit/a22ae84f8ec4a02a7094dd26b46e483940101f49) groups n=14 runner speeds by mod 7 and treats class safety as a quotient event. Classes {a,a+7} with a=1,…,6 and singleton {7} are literal for the initial segment only; arbitrary speeds can have missing or much larger classes. Pairwise near independence in this quotient does not establish a seven-way intersection. The exact pair covariance reveals which CRT marks are genuine.

## General arbitrary-threshold pair law
For positive speeds v,w divide by d=gcd(v,w), obtaining coprime a,b. Let S_v(h)={||vt||≥h}. For 0≤h≤1/2,
    |S_v(h)∩S_w(h)|=(1−2h)^2+[B2({(a−b)h})−B2({(a+b)h})]/(ab).
Here B2(x)=x²−x+1/6 on [0,1], periodically extended. Proof: the indicator has nonzero Fourier coefficients −sin(2πkh)/(πk). The common resonances are indexed by multiples of (b,−a); multiply sines, use the cosine-difference identity and the absolutely convergent B2 Fourier series. This extends the exact mod-4 half-circle character pair formula to all thresholds, tracking two distinct residue marks.

## Exact CRT sign at denominator 2p
At h=1/(2p), if the REDUCED speed difference a−b is divisible by p, its B2 phase is 0 when divisible by 2p and 1/2 otherwise. Put x={(a+b)/(2p)}. Then covariance of the two safety indicators is exactly
    + x(1−x)/(ab)                 if a−b≡0 mod 2p,
    − (x−1/2)^2/(ab)             if a−b≡p mod 2p.
So the aligned parity lift is nonnegative, and the opposite parity lift nonpositive. This is an arithmetic CRT sign law for actual pair safety, not an assumed independence. Exact zero cases are visible: x=0 in the first, x=1/2 in the second. In both cases the magnitude is at most 1/(4ab). If p is prime and original speeds share a nonzero mod-p class, d is coprime to p so the reduced difference is still divisible by p; its parity must nevertheless be read AFTER reduction (division by an even d can change the lift). For odd original difference the opposite parity sign survives automatically.

For the initial segment of n=2p with odd prime p, class pairs (j,j+p), 1≤j<p, are coprime. Each class safety probability is
    ((p−1)/p)^2 − [{(2j+p)/(2p)}−1/2]^2/[j(j+p)].
In particular at p=7 there are six exact negatively corrected classes and the singleton speed7 has safety mass 6/7. The seven events cannot be treated as independent even though each individual pair-class marginal is close to the squared one-runner marginal. Indeed their joint safe mass is exactly zero in the initial segment, while closed lonely phases are the units a/14 by the [regular-polygon theorem](https://github.com/eliottcassidy2000/each-problem/commit/6c2c3e45658f25b18eb8d1333e521b15ff4b7e68). Marginal closeness cannot certify mass positivity. This is a concrete failure of substituting a probabilistic coupon-collector model for the actual periodic arithmetic.

## Required extra information
The class source criterion is correctly equivalent to all original speeds safe when every nonempty class is represented. But pairwise class correlations concern up to four original speeds, not just the within-class marginal computed here; the CRT quotient's inter-class majority orientation is not required by the safety intersection problem and no independent-tournament property follows. At simultaneous wall crossings the class safety can jump in batches; exact closed class handoff requires retaining the marked union of neighboring individual safe sets as in [S523b](https://github.com/eliottcassidy2000/each-problem/commit/b24b88142e8adb169c13ac56edf670661080cab3). The remaining task is a joint literal phase constraint, not merely selecting the sign of a pair term.

Three archive lenses: [S524 CRT quotient](https://github.com/eliottcassidy2000/math/commit/a22ae84f8ec4a02a7094dd26b46e483940101f49), [phase-residue lattice](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026), and [joint prime divisibility pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc). This exact sign/scale formula repairs the approximation without claiming LRC at n=14 or unrestricted runner count.
