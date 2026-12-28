# Transfer 273 — simultaneous folding closes a clustered double-tail family

Source [mac-mini July 27 S148](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2884-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s148-thm.md), index4918. For the single-tail fold the corrected threshold is h/w≥529/4, not 533/4 (the latter is a bound on (h+w)/w); later archive has this correction. The serial fold cascade requires separated levels. A joint fold handles some genuinely clustered tails.

If V=C∪T and there is an integer modulus q for which every t∈T is congruent to ±c modulo q for some c∈C, then all tail constraints duplicate core constraints at every phase j/q. So with H=max C,
`M(V) ≥ M(C)−H/(2q)`
by snapping a core maximizer to the nearest q-grid point. This removes *all* of T with one rounding cost. The tails may be arbitrarily close to one another, so it cannot be inferred from a large successive height ratio. The condition can be checked literally by residues.

**A sharper exact all-height example:** for every integer h≥13,
`V_h={1,2,...,11,h−1,h+1} has M(V_h)≥1/13.`
At q=h both added speeds fold to ±1, regardless of their mutual ratio. Let t=floor(h/12)/h. It lies in (0,1/12]. For any i≤11, i t≥t and 1−i t≥t, so the minimum core clearance is precisely t. Thus M(V_h)≥floor(h/12)/h, which is ≥1/13 when h≥132: writing h=12k+r, r≤11≤k gives 13k≥h. This exact one-sided grid argument is sharper than a symmetric rounding error estimate.

For 13≤h≤131, a finite exact census of the rational candidates j/d, d∈{2v_i, v_i+v_j, |v_i−v_j|}, gives a witness≥1/13 in all119 cases. Proof of the candidate rule: any maximum has a slope change at a cusp or an intersection of two affine branches; equal slopes cannot cause an isolated slope transition. Symmetry lets one test 0≤j≤d/2. Exact replay:

```javascript
for(let h=13;h<=131;h++){
 const V=[...Array.from({length:11},(_,i)=>i+1),h-1,h+1];
 const ds=new Set(V.map(v=>2*v));
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
  ds.add(V[i]+V[j]);ds.add(V[j]-V[i]);
 }
 let hit=false;
 outer: for(const d of ds)for(let a=0;2*a<=d;a++){
  const m=Math.min(...V.map(v=>{let r=v*a%d;return Math.min(r,d-r)}));
  if(13*m>=d){hit=true;break outer;}
 }
 if(!hit)throw Error("failed "+h);
}
```

At h=13 the exact maximum is 1/13 (same candidate census), so the uniform lower bound is sharp. In particular this entire clustered family lies strictly above the 3/41 near-tight threshold. More generally {1,...,d−2,h−1,h+1} has M≥floor(h/(d−1))/h≥1/d whenever h≥(d−1)(d−2) and the speeds are distinct. We have not checked the finite small h remainder uniformly in d. This advances the paired fold toward bounded multi-stranger families but says nothing about arbitrary clusters with different residues; no unrestricted LRC14 proof.
