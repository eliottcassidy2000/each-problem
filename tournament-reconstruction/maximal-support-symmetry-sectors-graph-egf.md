# The top two support coefficients of every random-tournament symmetry sector

Write A_(2r)(n) for the polynomial multiplying 2^(-2rn) in the fixed-defect expansion of P(Aut(T_n) ≠ 1) for a uniform labeled tournament. Here the defect of H is number of moved vertices minus number of nontrivial vertex orbits. Let
```
G(z) = sum_(j>=0) 4^binom(j,2) z^j/j!,
S_r = -2^r r! [z^r] G(z)^(-1/2).
```
Use S_0=-1. For r≥1 the coefficient of binom(n,3r) in A_(2r) is
```
2^(2r(r+1)) (3r)!/(6^r r!) S_r.
```
For r≥2 the coefficient of binom(n,3r−1) is
```
-6 · 2^(2r(r+1)) (3r−1)!/[5! · 6^(r−2) (r−2)!] · S_(r−2).
```
In particular sector 4 (defect 8) begins with
```
2^(40−8n) [457919000 binom(n,12) − 138600 binom(n,11)
           + polynomial of degree at most 10].
```
This does not give the smaller-support coefficients of sector 4. The first S values are 1,5,199,29735,16269601,34052580125. The formulas reproduce the top two supports in [the third-sector census](https://github.com/eliottcassidy2000/each-problem/commit/74b42860698c97013a9e9382046158a9e9c487fe).

## Reduction to a finite subgroup sum

Odd-order H on named support of size s and defect d fixes each tournament with probability 2^(b−binom(s,2)+ds−dn), where b is the number of unordered-pair orbits internal to its support. No pair can be reversed by odd-order H; each internal pair orbit supplies one bit, and each external vertex sees just one bit per H-orbit. The coefficient weight is -mu(1,H), the subgroup-lattice Möbius function, by ordinary Möbius inversion of the trivial-group indicator. For any fixed defect cutoff, the omitted actual automorphism groups have exponentially smaller total probability even after any fixed polynomial factor. Indeed if a permutation moves s sites, all pairs touching those sites have orbit lengths at least 3, yielding the bound 2^(-s(2n−s−1)/3). Union over at most n^s permutations, splitting at n/2, handles all s beyond a suitably large fixed cutoff. Otherwise the group's mean moved support is bounded (Burnside), so the group's support is bounded since all nontrivial orbits have size at least 3. Enumerate those finitely many group types relative to each support: each defect larger than the cutoff is at least two larger by parity. The truncated Möbius statistics are also polynomially bounded, which makes the asymptotic identity legitimate on the rare omitted event.

## Maximal support: all orbits are triples

At defect 2r the support bound is 3r. Equality forces r triple orbits, and on a fixed partition into triples the group is a full-support subspace H of F_3^r. Each coordinate functional is nonzero and the finite-lattice Möbius weight for dimension k is (-1)^k 3^binom(k,2); this follows by the Gaussian-binomial identity, or by the usual subspace-lattice recurrence. There is one internal pair orbit in each triple. Between triple shores i,j there are three pair orbits if the two coordinate restrictions to H are proportional, and one otherwise. Thus b=r+binom(r,2)+2m(H) with m the number of proportional pairs. The support prefactor becomes 2^(2r(r+1))·4^m.

Expand 4^m = product_(i<j)(1+3·1[proportional on H]) over graphs F on the r named coordinates. If F has c components, proportionality on its edges means all coordinate restrictions within each component differ by prescribed signs. Full support makes the relative sign pattern unique, with 2^(r−c) possibilities. For a fixed choice the allowable H are exactly the full-support subspaces of an F_3^c coordinate space. The sum of their Möbius weights is (-1)^c by inclusion-exclusion over missing coordinates: the total subspace Möbius sum on a positive-dimensional coordinate subspace vanishes, and only the zero-dimensional intersection contributes. Therefore the signed subgroup sum on a fixed partition is
```
sum_F (-1)^(c(F)+1) 2^(r−c(F)) 3^|edges(F)|.
```
The EGF for all edge-weight-3 graphs is G because each allowed edge contributes 1+3. The connected-component EGF is log G. Weight each component by −1/2, then multiply by −2^r, giving exactly S_r. The number of named triple partitions is (3r)!/(6^r r!).

## One site below maximal support: a 5-shore

If s=3r−1, the number of nontrivial orbits is r−1 and the total excess over triple-orbit size is 2. Thus one orbit has size 5 and the other r−2 size 3. The projection to S_5 has odd order and is transitive. Its order divides 15; its necessarily normal Sylow 5-subgroup has normalizer of order 20 in S_5, so the projection equals C_5. The full subgroup then splits C_5×H for a full-support subspace on the triples, by coprime orders. The lattice Möbius weight gains a factor −1, and there are six C_5 subgroups on the named 5-shore. The pentagon has two internal pair orbits and exactly one orbit across it and any triple. Put t=r−2: the baseline internal pair orbits are 2+2t+binom(t,2), with the same additional 2m(H); substitution gives the same common factor 2^(2r(r+1)). The named partitions count is (3r−1)!/[5! · 6^t t!]. This proves the second formula, including t=0 with S_0=−1.

## Exact coefficient replay

```js

function S(r){
 let edges=[];for(let i=0;i<r;i++)for(let j=0;j<i;j++)edges.push([i,j]);
 let total=0n;
 for(let mask=0;mask<2**edges.length;mask++){
  const p=Array.from({length:r},(_,i)=>i);let c=r,e=0;
  const find=i=>p[i]===i?i:find(p[i]);
  for(let k=0;k<edges.length;k++)if(mask&(2**k)){e++;let [a,b]=edges[k].map(find);if(a!==b){p[a]=b;c--;}}
  total+=(c%2?1n:-1n)*2n**BigInt(r-c)*3n**BigInt(e);
 }
 return total;
}
function egf(N){
const a=[], b=[1n];
function bin(n,k){let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t;}
for(let j=0;j<=N;j++)a.push(2n**BigInt(j*j)); // a_j=2^j 4^binom(j,2)
for(let n=0;n<N;n++){
 let z=0n;
 for(let j=1;j<=n;j++)z+=2n*bin(n,j)*a[j]*b[n+1-j];
 for(let j=0;j<=n;j++)z+=bin(n,j)*a[j+1]*b[n-j];
 if(z%2n)throw Error("integer");b.push(-z/2n);
}
return b.slice(1).map(x=>-x);
}
console.log([1,2,3,4,5,6].map(x=>String(S(x))));
console.log(egf(8).map(String));
```

Three historical connections: [connected-graph extraction](https://github.com/eliottcassidy2000/math/commit/c5fdae057f8677c158fa0ee710f00959ba0c888c) replaces each connected overlap component by one decorated site; [minimal Möbius carriers](https://github.com/eliottcassidy2000/math/commit/069aace1d587cec3014ed72d6c17f77b9d9ce8ef) are a distinct normal-form problem, but likewise keep the named split factors before imposing compatibility; [Moore projector coding](https://github.com/eliottcassidy2000/math/commit/21ef100d9e36025b301dc34f846ffecd0f2cb377) retains rank-bearing subblocks, analogous here to the pair projections that distinguish one internal orbit from three on a pair of shores.
