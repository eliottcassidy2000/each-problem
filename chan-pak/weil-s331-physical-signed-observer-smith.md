# Physical signed slot lattice: double-factorial Smith tariff for singleton wrappers
2026-12-30. Chronological transfer 744, S331 index 5391.

Use the [archived strong-source lattice theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/PHYSICAL_LATTICE.md): at order n>=5, signed integral combinations of differences of strong tournament polynomials generate exactly 2 z^delta Z[z^2] in degrees <=n-2, with delta=1 for odd n, 2 for even n. This theorem is inherited; signed combinations are not necessarily single realizable differences. Combine with the [previous wrapper observer](https://github.com/eliottcassidy2000/each-problem/commit/bfafcdff026e196831f370eac3511a9f9d840078).

## The exact rectangular Smith normal form

Let d=floor((n-1)/2), and collect r>=1 Hamilton-read differences after 0,...,r-1 successive singleton triangle wrappers. The integer map from the full signed physical slot lattice has rank l=min(r,d). Its nonzero Smith factors, indexed 1<=j<=l, are

* odd n: 2 (j-1)! (2j-1)!;
* even n: (j-1)! (2j)!.

For example the odd-order sequence begins 2,12,480,60480; the even-order sequence begins 2,24,1440,241920. These are for the signed physical lattice, not the unrestricted evaluation bank (whose jth factor was simply (j-1)!).

Proof. Use the integral Newton basis
    B_j(z)=2 z^delta product_(i=1)^(j-1)(z^2-i^2).
It is monic after dividing by 2 z^delta, with triangular integral basis change from the monomials in z^2. Let V_ij=B_j(i) at i=1,...,r. The exact wrapper factorization from S330 says the actual scalar read matrix is unimodularly row-equivalent to D V, where D_ii=(i-1)!.

The zero pattern V_ij=0 when i<j follows from the named roots. For i>=j, the key identities are
    i product_(h=1)^(j-1)(i^2-h^2) = (2j-1)! binom(i+j-1,2j-1);
    (i/j) binom(i+j-1,2j-1)
      = binom(i+j,2j)+binom(i+j-1,2j).
The first is a consecutive factorial product; the second is the sum of the two adjacent binomial coefficients. Thus V_jj=2(2j-1)! for odd n, V_jj=(2j)! for even n, and each column is divisible by V_jj entrywise. At row i>=j, (j-1)! also divides (i-1)!. Consequently D V equals a rectangular lower unitriangular quotient times the claimed diagonal. Extra columns beyond row r are zero; extra rows after the last nonzero diagonal are integer combinations of earlier rows. Unimodular row operations remove the lower entries; each positive diagonal divides the next. This proves the Smith assertion for all r, not merely a determinant computation.

## Modular information

For any modulus M, the attainable subgroup of scalar difference vectors coming from SIGNED combinations of strong-source differences has size exactly product_(j<=l) M/gcd(M,s_j), with s_j the appropriate factor above. This is not a count of attainable scalar values from individual tournaments. At odd p the first p-adic loss for a sufficiently long bank happens at j=(p+1)/2, on both parities, rather than the unrestricted register's j=p+1. The evaluation map itself pays for the identification of opposite residues. For p=2 all physical differences are even; after dividing by 2 the factorial precision costs are v2((j-1)!)+v2((2j-1)!) for odd n, plus v2(j) for even n.

## Arithmetic verification

The following checks every column entry in 80 rows through basis index 40 at both parities (6400 exact products). The proof is all-order.
```js
function fact(n){let v=1n;for(let i=2;i<=n;i++)v*=BigInt(i);return v}
for(let delta=1;delta<=2;delta++)for(let j=1;j<=40;j++){
  let diag=2n*fact(2*j-1)*BigInt(delta===2?j:1)*fact(j-1);
  for(let x=1;x<=80;x++){
    let v=2n*BigInt(x)**BigInt(delta)*fact(x-1);
    for(let i=1;i<j;i++)v*=BigInt(x*x-i*i);
    if(v%diag || x===j&&v!==diag || x<j&&v!==0n)
      throw Error("Smith divisibility");
  }
}
```

## Cross-archive interpretation
The [matching section threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/MATCHING_SECTIONS.md) has a factorial at the opening observable slot, but counts exterior matching assignments instead of Newton coefficients; the two tariffs are not silently identified. The [primitive binary return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/PRIMITIVE_BINARY_RETURN.md) has determinant 640 prime to 7 and lifts a full marked local address, whereas in this observer actual polynomial evaluation can lose a digit already at the fourth 7-adic slot. The [switch-surface reanchoring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md) distinguishes an invertible physical selection from a mere symmetric bilinear register; our unimodular elimination acts on a signed linear lattice and does not certify a selectable tournament. The [peer's first prime-power arity collision](https://github.com/eliottcassidy2000/each-problem/commit/64cbbd7e8a490922d79947dc1df3e682918c6e48) likewise retains the carry polynomial rather than treating equal aggregate reads as equal data.

No ordinary tournament existence theorem, arbitrary absolute count coverage, or Chan–Pak proof is asserted.
