# Opus S524: exact two-runner CRT channel debt, with parity sign

Source [S524 CRT quotient metagraph](https://github.com/eliottcassidy2000/math/commit/a22ae84f8ec4a02a7094dd26b46e483940101f49) found near-independent seven-channel clearance in bounded cases. General speed banks need not fill each residue class twice; a fixed mod-p channel may have arbitrary multiplicity. For the actual two-runner channel there is an exact pair measure at threshold h=1/(2p), with p odd.

For any positive a,b, reduce A=a/g,B=b/g, g=gcd(a,b). Writing B2(x)=x²−x+1/6 and taking fractional parts, the single-runner safe measure is 1−2h, and the pair correction to its square is
 R=(B2({h(A−B)})−B2({h(A+B)}))/(AB).
Proof: the centered safe indicator Fourier coefficient at nonzero k is −sin(2πkh)/(πk). Shared frequencies are (Bk,−Ak). Multiply and sum using 2 sin u sin v=cos(u−v)−cos(u+v) and the absolutely summable Bernoulli cosine series. This yields the formula without a heuristic decorrelation estimate.

If A≡B mod p (for an actual same-residue pair, this is ensured when p∤g), let x={A/p}. There are two cases:
* A,B have the same parity: (A−B)/(2p) integral, and (A+B)/(2p)≡x mod1. Thus R=x(1−x)/(AB)>0.
* A,B have opposite parity: (A−B)/(2p) is half-integral, and (A+B)/(2p)≡1/2+x mod1. Thus R=−||x||²/(AB)<0.
Here x≠0 since the coprime reduced pair cannot both be divisible by p. The sign of the actual two-runner channel debt is therefore determined by the dyadic bit, but its magnitude retains the named residue and both reduced speed heights. The scalar channel count alone is not enough.

At p=7, the archive's AP channels (a,a+7) for a=1,…,6 have opposite parity and gcd1. Their safe measure is exactly 36/49−||a/7||²/[a(a+7)]. Every such pair is negatively correlated, with generally different corrections. The singleton speed7 has safe measure 6/7. This establishes the literal two-runner contribution at the AP, not independence of the seven physical channels or a seven-way intersection proof. If two speeds in a class possess a shared p-power factor, reduce that factor BEFORE applying the residue sign rule; the general Bernoulli formula still holds.
