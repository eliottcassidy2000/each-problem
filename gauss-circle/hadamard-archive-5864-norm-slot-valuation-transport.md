# Inert gate and split-slot transport: the exact logarithmic price
Archive rotation 5864, 2026-12-23. Source: [1105/3315 inert gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gaussian_1105_3315_inert_gate_20261208/README.md). Read immediate [preceding packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_vitali_marked_shell_transport_20261208) and [following phase clock](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_collatz_square_sum_harmonics_20261208). Structural inputs: [radial band filter](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/radial-band-filter), [marked-read translations](https://github.com/eliottcassidy2000/translations), the preceding [rank transport](hadamard-archive-5863-growing-bank-packet-transport.md). Shannon S99's sharp Haar moment threshold and Hardy S204's opposite-end independent marks motivated retaining unit and valuation independently; neither result supplies an integer adjacency bound.

## One slot: residue-field repair with the whole unit retained
Let K/Q_p be unramified of degree d and let x be Haar uniform in O_K. With q=p (more generally relative unramified base of residue cardinal q), V=v(Nx)=d k has mass (1-q^-d)q^(-dk). Its normalized unit u=Nx/q^(dk) is Haar uniform in the base units, independently of k. For every specified first-digit norm unit, the primitive residue vector has exactly L=(q^d-1)/(q-1) choices, all equally likely even conditional on its full norm unit. Indeed the norm map on units is surjective, the finite-field norm is surjective, and the principal-unit norm is surjective by lifting using the nonzero residue trace. At precision q^m each norm residue has L q^((d-1)(m-1)) lifts.

Partition the L residue choices, separately for each norm residue, into buckets j=0,...,d-1 of sizes q^(d-1-j). Keep u and output q^(dk+j)u. The output valuation has mass
(1-q^-d)q^(-dk) q^(d-1-j)/L=(1-q^-1)q^(-dk-j),
exactly the Haar scalar distribution. This is a deterministic local repair with no change of normalized unit. The Gaussian 4/3 boost at q=3,d=2 is its first nontrivial member. Among policies that send the dk-shell only to its d sibling levels and preserve units, each conditional first-digit bucket has these uniquely forced sizes if the policy uses only the primitive residue. No nontrivial subgroup of the finite norm-one cyclic group can preserve the whole partition: each acts freely and the last bucket is a singleton. At precision m the equivalent symmetry bound is at most q^((d-1)(m-1)) for freely acting subgroups of the finite norm-one group, since the minimal bucket at each fixed unit contains that many points. The principal-unit norm kernel attains this. Thus the extra mark really breaks the residue symmetry, but need not break finer principal-unit symmetry. The fivefold clock's invariant quotient and odd tournament symmetry are analogous only at the level of preserving a marked subgroup, not identical invariants.

## Multiple slots: no bounded displacement, sharp logarithmic repair

For an etale unramified algebra product of r factors of residue degrees f_1,...,f_r, independent Haar coordinates give
S= sum_i f_i K_i,  Pr(K_i=k)=(1-q^-f_i)q^(-f_i k).
The scalar target T is geometric with survival Pr(T>=s)=q^-s. The norm unit is independent of S. Put g=gcd(f_i); for r>=2,
Pr(S=s)=C q^-s [z^s] product_i (1-z^f_i)^(-1), C=product_i(1-q^-f_i).
For s multiple of g, the coefficient equals
g/(product f_i) * binom(s+r-1,r-1) + O((1+s)^(r-2)).
Proof: decompose the rational series into partial fractions. Poles of order r are precisely the g common roots, with leading factor 1/product f_i in the (1-z/zeta)^(-r) coordinate. Their phases sum to g on multiples and zero otherwise; all other poles have lower order. Consequently Pr(S>=s)=Theta((1+s)^(r-1)q^-s), for all integral s (the next multiple of g is at bounded distance). The constants depend on the degrees and q.

**Sharp local tariff.** There is a coupling preserving the normalized unit with
T = S - (r-1) log_q(1+S) + O(1)
pointwise almost surely. No coupling can satisfy T >= S-c log_q(1+S)-O(1) a.s. for c<r-1. In particular no bounded displacement or upward-only transport is possible whenever there is more than one slot. Proof of upper construction: choose uniform rank R within (Pr(S>s), Pr(S>=s)] conditional on S=s, independently of the normalized unit, then set T=floor(-log_q R). R is uniform on (0,1). Both ends of the rank interval are Theta((1+s)^(r-1)q^-s) by the tail estimate. The stated bound follows. Extra rank randomness can be realized within the conditional Haar norm-one fiber, which is atomless when the total degree exceeds 1 (surjective unit norm; infinite compact kernel), or on a product probability space explicitly. Lower bound: if the proposed inequality held, for sufficiently large integers s monotonicity of x-c log_q(1+x) would imply Pr(S>=s)<=Pr(T>=ceil(s-c log_q(1+s)-C'))=O((1+s)^c q^-s), contradicting the source tail. This uses only the scalar marginal, so even a change in the normalized unit cannot improve the asymptotic cost.

Hence a completely split quadratic prime has an unavoidable logarithmic downward height tariff while an inert quadratic prime admits a bounded upward correction of precisely one digit. This sharpens the old real-height roster-versus-admissibility distinction: equal total degree does not imply equal local repair budget. For r=2, f=(1,1), the survival is exactly q^-s(1+(1-1/q)s), obtained by summing the negative-binomial probabilities. At q=3 the inert gate ratio 4/3 and the split gate's logarithmic cost belong to different mechanisms. The real Gauss-circle transport problem still requires control of integer intervals and compatible marks across primes, not merely these local Haar couplings.

## Reproducible sanity checks
```js
let tests=0;
for(let q of [2,3,5,7])for(let d=1;d<=10;d++){
  let L=(BigInt(q)**BigInt(d)-1n)/BigInt(q-1), sum=0n;
  for(let j=0;j<d;j++)sum+=BigInt(q)**BigInt(d-1-j);
  if(sum!==L)throw Error("bucket");tests++;
}
for(let q of [2n,3n,5n])for(let s=0;s<80;s++){
 let num=q+(q-1n)*BigInt(s), prev=q+(q-1n)*BigInt(s-1);
 if(s&&q*prev-num!==BigInt(s)*(q-1n)**2n)throw Error("split survival");
 tests++;
}
console.log(tests); // 280 identities
```

Links to the historical 1105 product box, modular doubling clock, and split transfer ledger are exact as marked local models; no claim of a Gauss circle bound, absolute shtuka, or a Collatz proof.
