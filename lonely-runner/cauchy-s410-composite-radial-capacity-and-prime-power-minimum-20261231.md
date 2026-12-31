# S410: composite radial cut and the prime-power base cover

**PROVED for lower endpoint protectors.** This extends the [S410 Bruhat–Tits descent reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-bruhat-tits-descent-s410.md) and [actual computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_bruhat_tits_descent_s410.py). Source codex:2026-05-31:S410. It incorporates the Ramanujan/Heraclitus exact layer cut and their upper-band correction from S399, but neither proves global LRC nor forces a primitive all-protected core to fail.

## Exact composite capacity

For threshold 1/N, owner u, lower protector 0<p<u, write endpoint t=a/q+ε/(Nu), where q|u, a∈U(q), ε=±1 and U(1) is the singleton 0. Put g=gcd(p,q), Q=q/g, b=p/g. The number of protected labels on a fixed sign at denominator q is exactly

    φ(q)/φ(Q) · #{z∈Z: gcd(z,Q)=1,
                       −Q/N−ε Qp/(Nu)<z<Q/N−ε Qp/(Nu)}.

Indeed p a/q=b a/Q, and reducing a mod Q maps unit groups surjectively with equal fibers φ(q)/φ(Q). Multiplication by b is a permutation on U(Q). The open interval is of length 2Q/N≤Q and hence never double-counts a congruence class. Replacing z by −z proves equality of the two sign capacities. The count can be evaluated without factoring numerator labels: for interval (l,r), the unit count is

    Σ_{d|Q} μ(d)[ceil(r/d)−floor(l/d)−1].

This includes strict endpoint equality exactly, and retains the physical shift p/(Nu) lost by a pure valuation budget.

For Q=1 every label is hit. For 2≤Q≤N/2 no label is hit, since a nonzero quotient unit is at distance at least 1/Q≥2/N and the endpoint shift is strictly less than 1/N. For Q≥N at least one unit, z=−ε, is hit. In the new composite bridge band N/2<Q<N there is exactly one candidate, z=−ε, and it is hit iff

    p/u > N/Q−1.

Thus a general composite threshold has an actual archimedean cut inside its valuation gap. The dyadic powers rule out that intermediate band, which is why the dyadic chart was unusually clean.

## Prime-power radial cut

Let N=ℓ^s, u=ℓ^k for prime ℓ, r=log_ℓ q, j=v_ℓ(p). The exact per-sign layer capacity is

    j≥r: φ(q);
    r−s<j<r: 0;
    j=r−s≥0: ℓ^(r−s);
    0≤j<r−s: 2(ℓ−1)ℓ^(r−s−1).

For the boundary Q=N the two integers in the shifted interval are zero and −ε, exactly one unit. For Q>N the interval length 2ℓ^(r−j−s) is divisible by ℓ, and its endpoints are not integers (the shift equals ε b/ℓ^(k+s−r) with ℓ∤b). Thus a proportion (ℓ−1)/ℓ of its integers are units. Multiplying by φ(q)/φ(Q)=ℓ^j gives the formula. Relative capacity in the last regime is 2/N, but at the boundary it is ℓ/((ℓ−1)N). These agree only for ℓ=2. This is the exact ramification correction to the dyadic mass law.

For s≥2 and a full lower cover let J=max selected valuation. At r=J+1≤k the maximal protector is in the forbidden band. All contributing protectors have j≤J+1−s, and each covers at most 2/N of the layer. Consequently every cover has ≥ceil(N/2)+1 speeds and, if equality holds, exactly one maximal protector and all other valuations ≤J+1−s. For odd ℓ and equality there can be at most floor((ℓ−1)/(ℓ−2)) lower protectors at j=J+1−s: the capacity deficit per boundary gate is (ℓ−2)/((ℓ−1)N), while the entire low bank has excess at most 1/N. Thus at most two boundary gates for ℓ=3 and at most one for ℓ≥5. In particular a sharp odd-prime-power bank with s≥2 needs J≥s (else all lower gates have j=0 and lie on the constrained boundary).

At u=N there is a stronger **exact minimum**:

    φ(N)+1    when s≥2,
    N−1       when s=1.

In the top r=s layer all contributing lower protectors are units j=0 and each hits exactly one of the φ(N) labels per sign. Hence every unit p<N is necessary. For s≥2, the layer r=s−1 can only be protected by one or more p divisible by ℓ^(s−1), as s−1−s<0. One such p covers every lower denominator layer; hence all units together with ℓ^(s−1) suffice, and the indicated minimum is forced. At s=1 all nonzero lower p are units and cover both top and q=1, with no extra radial gate. The dyadic case returns N/2+1, while odd powers have a genuinely higher base cost (e.g. N=9 needs seven, N=25 needs twenty-one). This is one precise finite obstruction to importing the dyadic fan unchanged into odd-prime trees.

## Exact replay

120,405 complete layer capacity tests for 2≤N≤24, 2≤u≤48, every lower p and every divisor q|u. The comparison uses integer residuals rather than real interval approximations.

```js
let checks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phi=n=>{let z=0;for(let i=0;i<n;i++)if(gcd(i,n)===1)z++;return z};
for(let n=2;n<=24;n++)for(let u=2;u<=48;u++)for(let p=1;p<u;p++)for(let q=1;q<=u;q++)if(u%q===0){
 let Q=q/gcd(p,q),actual=0,expected=0;
 for(let a=0;a<q;a++)if(gcd(a,q)===1){
  let m=u/q*a,z=p*(n*m+1)%(n*u);
  if(Math.min(z,n*u-z)<u)actual++;
 }
 for(let r=-Q;r<=Q;r++)
  if(gcd(Math.abs(r),Q)===1&&Math.abs(n*u*r+Q*p)<Q*u)expected++;
 expected*=phi(q)/phi(Q);
 if(actual!==expected)throw Error("capacity");
 checks++;
}
console.log(checks);
```

Three mechanisms: [dyadic endpoint gap S399](https://github.com/eliottcassidy2000/each-problem/commit/5370b2943011daa021e85b933cbdd76a75b162fd) isolates the forbidden band, [S400 adelic frontier](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698) identifies ramification and pruning separately, and [S391 literal CRT gates](https://github.com/eliottcassidy2000/each-problem/commit/27d0e49c739c986a81451206d1222507ee7173a2) retain the physical congruence labels. The new bound uses all three: arithmetic unit mass, exact endpoints, and the first layer above the selected radial maximum. Global propagation through all owners in a speed bank remains open.
