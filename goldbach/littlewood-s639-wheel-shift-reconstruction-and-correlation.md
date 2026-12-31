# S639: Exact Goldbach wheel collision, optimal small shift banks, and autocorrelation

Source [S639 obstruction carrier atlas](https://github.com/eliottcassidy2000/math/commit/7024c8ce31fbe5772960c90dbe7e4274e7af480f) (the manifest's later state-clear commit is 4cbd0e7...). The source tabulates primorial local survivors and asks for a side-channel jackknife rather than a raw density. This transfer proves the first divisor-profile collision, exact general recovery bounds, sharp finite probe banks, and a closed covariance law. Everything here is a finite wheel count, NOT an actual prime-pair count or proof of Goldbach or twin primes.

Let P be a nonempty finite set of distinct odd primes, W their product. For n mod W let R(n) count residues x mod 2W such that x and 2n−x are both coprime to 2W. The even Goldbach target is N=2n mod2W. CRT gives
R(n)=∏_{p∈P}(p−2+1_{p|n})=R_* ∏_{p|n,p∈P} r_p, with R_*=∏(p−2), r_p=(p−1)/(p−2).
The parity factor contributes exactly one choice. Compare the ordinary finite twin wheel: its count is R_* because the two excluded residues are always distinct at every odd prime. The counts ignore actual primality, the finitely many primes equal to wheel divisors, and interval endpoints.

## The scalar can lose the divisor profile

The first collision as successive odd primes enter the bank is at p=11, since
r_5=4/3=(6/5)(10/9)=r_7 r_11.
In the 2·3·5·7·11 wheel even targets N=10 and N=154 have distinct divisor flag sets {5} and {7,11}, yet both R=180. All eight products for the first three odd primes {3,5,7} are distinct: r3=2, r5=4/3, r7=6/5, so list them directly (1,2,4/3,6/5,8/3,12/5,8/5,16/5). Exact first collision refers to these sequential prime banks. Adding other primes and fixing their residue flags identically preserves the collision by CRT. A count is therefore not a recoverable local residue register.

## Exact shift reconstruction

A probe at h reads the exact count R(n+h), equivalently at actual even target N+2h. For arbitrary fixed probe positions, any bank that determines n mod W for all n must contain at least p_max−1 probes. Indeed with fewer probes at least two residues of n modulo p_max avoid −h for all probes; choose two such residues and make n,n' equal at all other primes. Then every local factor and count in the bank agrees. This is an information-theoretic lower bound even if unlimited arithmetic on the output is permitted.

A general deterministic upper bound is B=Σ_{p∈P}(p−1) consecutive probes h=0,...,B−1. Proof: suppose n,n' give equal outputs there. The log-count difference
f(h)=log R(n+h)−log R(n'+h)
=Σ_p log(r_p) [1_{p|n+h}−1_{p|n'+h}]
is a sum of p-periodic mean-zero sequences. If E denotes forward shift, each p summand is annihilated by Φ_p(E)=1+E+...+E^(p−1). Hence the whole f is annihilated by A(E)=∏Φ_p(E). Its degree is B, both the leading and constant coefficients are one, so B consecutive zero values force all integer values zero in both directions. The p-specific Fourier components are confined to nontrivial pth roots of unity. Distinct primes' nontrivial frequencies are disjoint. Therefore each component is zero, and since log(r_p)≠0, n≡n' mod every p; by CRT n=n' mod W.

No approximate logarithms need be computed. If A(z)=Σ a_j z^j (nonnegative integer coefficients), the preceding annihilation can equivalently be read as the exact multiplicative recurrence ∏_{j=0}^B [R(n+h+j)/R(n'+h+j)]^{a_j}=1. Its endpoint exponents are one. The Fourier step concerns only this exact finite-period signal.

For the consecutive prime banks through p=7,11,13,17, the general lower bound is already attained: using exactly p_max−1 consecutive shifts the profiles are injective on all 105,1155,15015,255255 residues respectively. This is an exact finite census, not an all-prime-bank claim. The proof of the general interval [p_max−1, Σ(p−1)] for the minimum works for every finite set P. Computing whether lower attainment holds for every consecutive bank is left open.

## Exact joint wheel law

For uniform n mod W, independent CRT residue indicators yield
E R = ∏ (p−1)^2/p.
At one prime write I=1_{p|n}, J=1_{p|n+h}. Then E I=E J=1/p, E IJ=1_{p|h}/p. Multiplying the local products and normalizing gives the exact two-read autocorrelation
E[R(n)R(n+h)]/(ER)^2 = ∏_{p∈P} [1+(p·1_{p|h}−1)/(p−1)^4].
In particular if h is coprime to W the covariance is strictly negative, whereas at h=0 the relative variance is ∏(1+1/(p−1)^3)−1. On broader wheels these products converge absolutely for each fixed integer h, because their corrections are O(p^−3). These are surviving finite-wheel correlations; replacing unit symbols with primality indicators introduces the hard distribution and parity barriers.

The exact prime jackknife on the single count is deletion of factor p−2+1_{p|n}; on normalized correlation it is deletion of its named factor above. These two reads price different effects. A scalar count releases the ratio collision above, but sufficiently many shifted reads recover every original even target residue.

## Exact replay outline

For P through 7,11,13,17 use:
```js
for(const P of [[3,5,7],[3,5,7,11],[3,5,7,11,13],[3,5,7,11,13,17]]){
 const W=P.reduce((a,b)=>a*b,1),k=P.at(-1)-1;
 const seen=new Set();
 for(let n=0;n<W;n++){
  const v=Array.from({length:k},(_,h)=>P.reduce((a,p)=>a*(p-2+Number((n+h)%p===0)),1)).join(",");
  if(seen.has(v))throw Error("collision");seen.add(v);
 }
 if(seen.size!==W)throw Error("coverage");
 console.log(P.at(-1),W,k);
}
```
For P=[3,5,7,11], a separate exact BigInt check used all 1155 cyclic shifts, summed R(n)R(n+h), and verified the correlation identity by integer cross multiplication in every shift. Independent audit reproduced the shift injection census through 17, lower/upper proofs, collision, and exact autocorrelation formula.

Archive lenses: [the twin-prime Goldbach six-wheel convolution](https://github.com/eliottcassidy2000/math/commit/cbcd3b28269d80834c172c749ec9276560c78d80) (its finite exceptional list must not be promoted to a proof), [the affine twin/Goldbach wheel equivalence](https://github.com/eliottcassidy2000/math/commit/43a93fe74d3ace490f6269fb8c4e08a91801ed6d) (not a primality equivalence), [prime-step Pell dyadic overlap and local sieve](https://github.com/eliottcassidy2000/math/commit/fb55249c47f0482534e17df0d8fc299b86974ebf) (separates marked local counts from prime existence). The source's carrier-jackknife has here become an exact observable-reconstruction question.
