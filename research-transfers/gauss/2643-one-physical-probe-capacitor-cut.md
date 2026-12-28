# Transfer 2643 — One physical numerator probe cuts both residual capacitors

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70629 (S196b/HYP-3037). The archive finds cross-cut behavior between two residual route pairs under magnitude and boundary-topology coordinates. Transfer2637 gave a parity bit. Now find the minimal *physical clearance probe* splitting the exact pairs simultaneously, so the bit is not a route label proxy.

Use the four rows
 A=AP13−{10,13}+{20,26}, B=AP13−{8,12}+{16,24},
 C=AP13−{12,13}+{26,36}, D=AP13−{12}+{72}.
At t=2/27 the minimum unsigned residues are exactly (2,1,2,1), hence A,C are strictly good at threshold1/14 and B,D fail there. This same single probe therefore separates both archived capacitor pairs.

Moreover q=27 is the **least reduced denominator** supporting one boolean threshold probe that separates both. Exact finite patterns on the four rows, in A,B,C,D order, for the closed threshold:
- q=2..13 or15..22 or24 or26: only 0000;
- q=14: only 1111;
- q=23: 0000,0100,1000;
- q=25: 0000,0010,0100;
- q=27: 0000,0100,1000,1010.
For strict threshold, q14 is instead all zero, all other conclusions unchanged. In fact the earliest simultaneous distinction by unthresholded exact gap is at 1/24 with residues (1,0,1,0); this is below threshold for every row, so the scalar gap and physical threshold have different costs. The arithmetic reason is pair-specific sign/residue positions, not denominator alone.

## Exact finite certificate
```js
let ap=Array.from({length:13},(_,i)=>i+1),row=(D,A)=>ap.filter(v=>!D.includes(v)).concat(A),V=[row([10,13],[20,26]),row([8,12],[16,24]),row([12,13],[26,36]),row([12],[72])],gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q=2;q<=27;q++){let patterns=new Set();for(let p=1;p<=q/2;p++)if(gcd(p,q)===1){let R=V.map(W=>Math.min(...W.map(v=>Math.min(v*p%q,q-v*p%q))));patterns.add(R.map(x=>14*x>=q?1:0).join(""))}console.log(q,[...patterns].sort())}
```

This is an explicit physical first cut in the four named rows. It neither proves that the same probe separates every future route nor makes the other (open) row a counterexample. The topology/scale capacitor distinction remains valid as a diagnosis of the archived feature ladder, but the extra marked phase has lower read cost for the particular four-row task.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/942391a7f82165e70e3be272de50c96908426298 — bounded witness floor: preserve the actual candidate time
- https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480 — abstract distance profiles: exact marked reads defeat scalar coarsening
- https://github.com/eliottcassidy2000/math/commit/1079ebabcf2ea5f5c4f5bcfb6447a50cee584734 — coprime resonance ladder: a denominator alone is not the residue

Peer parallel: the four-contact interval-seam determinant fence keeps individual contact phases. This one-bit arc probe likewise uses the named actual phase, rather than comparing only the two scalar heights.
