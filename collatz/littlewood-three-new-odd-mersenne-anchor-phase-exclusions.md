# Three new all-word odd-Mersenne anchor phases from the finite 3→7→15 tower

This is a rigorous extension of [Gauss's reviewed uniform odd-Mersenne lag theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/03294b4a4c48af194cd0b12ee20f2c2cd1c94db5) and Euler's rational comparison to general smaller odd anchors. It is not a proof of positive Collatz convergence.

**Theorem.** Let e>15 be odd, M=2^e−1 and y_k=3^k2^(e−k)−1, 0≤k<e. Suppose a smaller positive odd seed x<M reaches y_k in g accelerated odd steps. Then, simultaneously,

    g−k > 1 + max_{d in {1,3,7,15}} v_3(e−d).

This fence is uniform over all original uncooled ascent checkpoints k, all individual valuations and arbitrary g. The d=1 term is the previous theorem. The three new exceptional anchor exponents d=3,7,15 are certified below. It remains possible for a longer lag or a later cooled meeting to exist.

## General anchor-band test

Define S_d to be the complete union of ordinary Collatz trajectories (including even states) from every positive odd seed below 2^d−1, if these trajectories are verified to reach 1. Include 1,2,4. Suppose S_d avoids (i) each integer y^d_k=3^k2^(d−k)−1 for 0≤k<d and (ii) all integer bands

    [2^q(3^r−2^(r−d)), 2^q 3^r),     r≥d, q≥0.

Only finitely many bands can intersect the verified bounded S_d. Then the above conclusion holds for this particular odd d, all odd e>d. Entire ordinary trajectories are essential: the first rational-to-integer crossing can be even.

Proof. Assume h=g−k≤1+v3(e−d). The shifted height bound y+1≤(3/2)(x+1) on every accelerated step implies g>k. For the actual inverse halving word (a_1,...,a_g) in reverse order put E_j=sum_(i≤j) a_i. Its partial inverse is X_j(y)=(2^E_j y−C_j)/3^j with C_j≥0, C_j/2^E_j=Σ_(i=1)^j 3^(i−1)/2^E_i≤(3/2)^j−1.

Compare with the rational endpoint Y=3^k2^(d−k)−1. By LTE, v3(y_k−Y)=k+1+v3(e−d)≥g; since E_g≥g>k, the dyadic denominator is canceled too. Thus z=X_g(Y) is an integer. If k<d, Y is a positive odd integer; all partially reversed values are integral (any residual ternary denominator could not disappear in further inversions), and positive. If k≥d take j=0 at k=d, otherwise the first j with E_j≥k−d. Here j≤k−d, because every a_i≥1. The all-one inverse comparison gives X_j(Y)+1≥2^d(3/2)^(k−j)≥3^d, so it is positive. After crossing, any residual denominator is a power of 3; final integrality implies it was already canceled. Every subsequent partial inverse is then a positive odd integer, including z. The crossing value need not itself be odd.

Writing λ=(2^E_g/3^g)(3/2)^k, the shifted inverse inequality gives z+1≤λ2^d (each inverse affine additive term in shifted coordinates is nonpositive). Also x=z+λ(2^e−2^d). If λ<1 the first inequality gives z<2^d−1; if λ≥1 the second and x<2^e−1 give the same strict bound. Hence z belongs to the finite verified seed set for d.

When k<d the forward trajectory from z to Y is integral and odd under the actual word; Y belongs to S_d, contradicting (i). When k≥d, the first integral crossing X_j(Y) is reached from z under the *ordinary* Collatz map: all subsequent reversed values are odd, and if X_j(Y) is even it is visited during the last chain of halvings. Put r=k−j≥d and q=E_j−(k−d)≥0. Applying the explicit C_j bound yields

    X_j(Y) ≥ (2^E_j/3^j) [2^d(3/2)^k−(3/2)^j]
           = 2^q(3^r−2^(r−d)),
    X_j(Y) < 2^q3^r.

Thus this ordinary state is in a forbidden band (ii). Contradiction in both cases. This retains the absolute integer crossing, not just an eventual 3-adic address.

## Exact finite certificate

Verified d=3 (8 distinct full states, maximum 16, no bands below it); d=7 (263 states, maximum 9232, candidate bands (r,q)=(7,0),(7,1),(7,2),(8,0)); d=15 (65743 states, maximum 121012864, bands (15,0..3),(16,0..1)). None contains an early checkpoint or an integer band member. Each finite trajectory was checked to reach a previously certified state, not simply to repeat inside its own path. The exact replay uses BigInt only:

```js
for(let d of [3,7,15]){
  let top=(1n<<BigInt(d))-1n, done=new Set([1n,2n,4n]), max=4n;
  for(let x=3n;x<top;x+=2n){
    let y=x, path=[], local=new Set();
    while(!done.has(y)){
      if(local.has(y))throw Error("unresolved cycle");
      local.add(y); path.push(y); if(y>max)max=y;
      y=y%2n===0n?y/2n:3n*y+1n;
    }
    for(let v of path)done.add(v);
  }
  for(let k=0;k<d;k++)
    if(done.has(3n**BigInt(k)*2n**BigInt(d-k)-1n))
      throw Error("early anchor hit");
  let bands=0;
  for(let r=d;;r++){
    let lo=3n**BigInt(r)-2n**BigInt(r-d), hi=3n**BigInt(r);
    if(lo>max)break;
    for(let q=0;(lo<<BigInt(q))<=max;q++){
      bands++;
      for(let z=lo<<BigInt(q), u=hi<<BigInt(q);z<u&&z<=max;z++)
        if(done.has(z))throw Error("band hit");
    }
  }
  console.log(d,done.size,String(max),bands);
}
```

Band lower endpoints grow strictly with r and q, so both loop stops are justified. For d=3,7,15 the outputs are (3,8,16,0), (7,263,9232,4), (15,65743,121012864,6).

The new residue gates at e≡3,7,15 mod powers of 3 are additional to the reviewed e≡1 gate. This is finite-anchor certification of an infinite family of literal all-word exclusions, with no cutoff on the checkpoint k. The natural exponent 31 is a possible next anchor but would need a different exact certificate; extrapolating the 3→7→15 pattern is not a proof.
