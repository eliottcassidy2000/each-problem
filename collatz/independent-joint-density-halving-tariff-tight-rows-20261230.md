# Independent exact joint density/mean-halving audit and tightened half-planes

30 December 2026. Independent review of the [three transfer banks/four joint sectors](https://github.com/eliottcassidy2000/each-problem/commit/0acbd1db79e73fa12f1b884a501c8849a649e099) passes. The existing potentials certify slightly sharper half-planes without changing their state size or tilts.

I reran the literal candidate generation, replacing the verifier by exact BigInt arithmetic, requiring every unit F[i]>0 and every nonunit F[i]=0, and explicitly checking no duplicate residue during the 1458 row visits. This gave all three published minima and the following exact maximum upper-enclosed ratios (not claims about the actual unrounded operator spectral radius).

| r,z | min F | exact largest rounded row ratio | rational upper q |
|---|---:|---|---:|
| 47/50,10 |302869|166447350/17361000|9.588|
| 17/20,3 |1009760|57672920/21348380|2.702|
| 4/5,2 |1422572|15237395/8814080|1.729|

Keep candidate generation from the pinned source, maxF=2^24. The following verifier is a replacement for its row-check loop. Call with the same R,D,z,wantMin and q1,q2 as below.

```js
for(let i=0;i<N;i++)if(i%3?F[i]<=0:F[i]!==0)throw Error('positivity');
let v=1,H=(BigInt(R)*BigInt(maxF)+BigInt(D-R)-1n)/BigInt(D-R);
let checks=0,vis=new Set();
for(let j=0;j<2*C;j++){
  const h=BigInt(v%3===1?F[(v-1)/3]:0);
  v=v%2===0?v/2:(v+M)/2;
  H=(BigInt(R)*(H+h)+BigInt(D-1))/BigInt(D);
  if(j>=C){
    let W=BigInt(D)*H+BigInt(R*(z-1))*h;
    let den=BigInt(D)*BigInt(F[v%N]);
    if(vis.has(v)||BigInt(q2)*W>BigInt(q1)*den)throw Error('row');
    vis.add(v);checks++;
  }
}
if(checks!==1458||v!==1)throw Error('orbit');
```

The proof of the upper envelope is unchanged: the exact geometric tail satisfies H(v/2)=r(H(v)+h(v)), and the added k=1 tilt is r(z−1)h(v). Initial H≥r maxF/(1−r) bounds the infinite positive tail, upward recurrence preserves it, all lift rows are tested. The final inverse source may be nonunit (only there); a full geometric tilted row supplies a finite factor. Intermediate nonunits cannot continue. The weighted sum over all depth-d words is therefore ≤const·q^(d−1).

For a physical record history, gain G=3^d2^(-K); when K/d≥a and e/d≥ρ, r≥1/2,z≥1, we have pointwise
G≤r^K z^e [3(2r)^(-a)z^(-ρ)]^d.
Thus each row with exact drift q·3(2r)^(-a)z^(-ρ)<1 pays the entire sector. The previously established physical offset factor, summable actual no-return root bank and bounded prehalvings transfer this harmonic sum to the named semantic failures; no independence or typicality of actual orbits is used.

The tightened exact rows and their new 100th-power drift comparisons are:

```js
cert(47,50,10,9588,1000,302869);
cert(17,20,3,2702,1000,1009760);
cert(4,5,2,1729,1000,1422572);
function drift(R,D,z,q1,q2,A,E,L){
 if(!(BigInt(3*q1)**BigInt(L)*BigInt(D)**BigInt(A) <
 BigInt(q2)**BigInt(L)*BigInt(2*R)**BigInt(A)*BigInt(z)**BigInt(E)))
 throw Error('drift');
}
drift(47,50,10,9588,1000,204,90,100);
drift(47,50,10,9588,1000,186,95,100);
drift(17,20,3,2702,1000,229,80,100);
drift(4,5,2,1729,1000,248,70,100);
```

All four comparisons independently passed. The enlarged sectors are:

| singleton frequency e/d at least | required mean halving count K/d at least | previous requirement |
|---:|---:|---:|
| .90 |2.04|2.10|
| .95 |1.86|1.90|
| .80 |2.29|2.30|
| .70 |2.48|2.50|

In particular these half-planes are unconditional physical first-power tariff results but do not exhaust the middle-frequency region or prove Collatz. The conditions are simultaneous on each *actual* record history. No averaging of independently sampled marginal densities is involved.
