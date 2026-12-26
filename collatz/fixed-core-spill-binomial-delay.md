# Exact post-spill binomial delay on the fixed-core 110 rail

Fix any positive odd a. Let n_ℓ=4·8^ℓ a−5, ℓ≥1. Use the shortcut map
T(x)=x/2 at even x and (3x+1)/2 at odd x. In the shifted coordinate x+5,
a valid 110 block multiplies by 9/8: its intermediate states at x=8u−5
are 12u−7 and 18u−10 and its endpoint is 9u−5. The initial ℓ−1 such
blocks are valid because before each of them u is even. The initial
intermediates and endpoints exceed n_ℓ. Their last endpoint, with ℓ=1
allowed as zero completed blocks, is
`x_ℓ=32a·9^(ℓ−1)−5`.

The [two-adic-logarithm delay](https://app.slack.com/archives/C0CR5PHT4LR/p1798260742517669)
controls every index with its own orbit. Here is a complementary
unconditional **exact finite population law** for unrestricted ordinary
odd arrivals, not future marked bursts. The constant is uniform in a.

**Theorem.** On every interval of 2^J consecutive positive indices ℓ,
the first J+8 post-spill shortcut parity bits have fixed prefix and every
J-bit suffix exactly once:
```
a mod 8     1          3          5          7
prefix      11011111   11011101   11011110   11011100
c(a)        6          5          5          4
```
Consequently the number of completed accelerated odd-to-odd transitions
in the first J+7 shortcut steps from the spill is exactly
c(a)+Binomial(J,1/2) under uniform index sampling on that interval.
The term c counts ones at times 1,…,7, not the spill at time zero.
More precisely, if r>c(a) then its r-th odd arrival is at time 7+b,
1≤b≤J, on exactly
`binom(b−1,r−c(a)−1) 2^(J−b)`
indices. Out-of-range binomial coefficients are zero.

**Proof.** For nonzero integer differences LTE gives
`v₂(9^u−9^v)=3+v₂(u−v)` for u,v≥0.
It follows that v₂(x_ℓ−x_ℓ′)=8+v₂(ℓ−ℓ′).
Thus a full 2^J index window gives each lift of x_ℓ≡32a−5 mod 256 once
modulo 2^(J+8). The finite parity map of length L is bijective
from residues modulo 2^L: if two x share the first L bits, each
composed step divides their difference by 2 and multiplies its numerator
by an odd unit, so the starting difference must be divisible by 2^L.
Conversely, starts congruent modulo 2^L have the same L bits by the same
induction. Read the 8-bit prefixes of 32a−5 for a=1,3,5,7.
Odd positions after time zero are precisely odd-to-odd transition
completions. The stated arrival count is open-and-shut binary counting:
fix the last bit at the arrival, choose the earlier ones, then allow the
remaining suffix freely.

**Actual height.** For shortcut time j, T^j(x)≥x/2^j, and every omitted
ordinary 3x+1 step is larger than its following shortcut endpoint. Since
`x_ℓ/n_ℓ > (9/8)^(ℓ−1)` for ℓ>1, every site through J+7 shortcut
steps stays above n_ℓ whenever (ℓ−1)log₂(9/8)>J+7.
In particular this holds throughout [2^J,2^(J+1)) for J≥7.
The exact number on that shell with fewer than c(a)+k certified odd
arrivals is Σ_{b=0}^{k−1} binom(J,b). There may be further arrivals
above n_ℓ; this is not a count of final stopping times.
For any fixed ε∈(0,1/2), in that shell all but at most
`2^J exp(−2ε²J)` indices have at least
c(a)+floor((1/2−ε)J) such arrivals. This is an ordinary, physical
post-ascent delay of (1/2−o(1))log₂ℓ odd transitions on a density-one
set of indices (take for instance ε=J^(−1/4)). The statement uses
no independence along an individual orbit.

The finite phase bank fully explains this logarithmic scale, not a
linear delay in ℓ. A longer delay would require an additional relation
between late parity and the actual exponential representatives.
This does not address eventual descent.

## Archive connections

- [Critical Farey cycle-lemma law](https://github.com/eliottcassidy2000/math/blob/72ee7577079853e9216aba4ad70b7720d6a84cef/research/collatz_critical_farey_survival_run_poisson_20261225.md)
  counts fixed-weight words under a prefix wall. Here the literal height
  buffer makes the wall inactive throughout the sampled suffix.
- [Mask-zero parallel cylinder quotient](https://github.com/eliottcassidy2000/math/blob/de4bcca64246b9a5ef630292dd6ef2df9f6ce7f8/05-knowledge/results/chanpak_dyadic_collision_ports_20261115/MASK_ZERO_ORBITS.md)
  separates dyadic transport from actual equality; here v₂ of differences
  is exactly the transfer cost, not an orbit-joining assertion.
- [Named endpoint window collision energy](https://github.com/eliottcassidy2000/math/blob/8c2cd801881f14fdf5f69c7dc3102bd8096f1138/research/collatz_named_endpoint_window_collision_energy_20261225.md)
  retains a separate physical window condition. The elementary height
  inequality here certifies it directly instead of inferring it from
  a finite residue law.

## Replay: 24,552 suffixes and 7,168 integer-height inequalities

```js

function pow(a,n,m){let r=1n;for(;n;n>>=1){if(n&1)r=r*a%m;a=a*a%m;}return r}
const pref=['11011111','11011101','11011110','11011100'];
let checks=0,heightChecks=0;
for(let J=0;J<=9;J++)for(const start of [1,17,2**J])for(let a=1;a<=15;a+=2){
 const m=1n<<BigInt(J+8), bank=new Set();
 for(let ell=start;ell<start+2**J;ell++){
  let x=(32n*BigInt(a)*pow(9n,ell-1,m)+m-5n)%m, w='';
  for(let j=0;j<J+8;j++){
   const b=x&1n;w+=b;x=(b?(3n*x+1n)/2n:x/2n);
  }
  if(w.slice(0,8)!==pref[(a%8-1)/2])throw Error('phase');
  const tail=w.slice(8);if(bank.has(tail))throw Error('duplicate tail');
  bank.add(tail);checks++;
  if(start===2**J&&J>=7){
   const n=4n*8n**BigInt(ell)*BigInt(a)-5n;
   const spill=32n*9n**BigInt(ell-1)*BigInt(a)-5n;
   if(spill<=n*(1n<<BigInt(J+7)))throw Error('height');
   heightChecks++;
  }
 }
 if(bank.size!==2**J)throw Error('missing tail');
}
console.log(checks,heightChecks);

```
