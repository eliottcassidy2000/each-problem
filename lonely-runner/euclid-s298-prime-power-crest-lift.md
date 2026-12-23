# S298 — exact prime-power crest lift with a missing-slope pair law

Archive record 3771, [S298 receipt](https://github.com/eliottcassidy2000/math/commit/9244038c44a6999136c0f18a518489393e312939) is an open claim stub for assembly of LRC(14). Rather than treat the unfinished assembly as a proof, we advance its missing scale-normal coherent-pack dispatch. In [S297](euclid-s297-prime-power-first-witness.md) we showed a primitive near-dilate can require prescribed arbitrarily high raw first denominator.

## Physical lift theorem
Fix an odd prime p, e>=2, P=p^(e-1), Q=pP, and a set K⊆F_p of m distinct slopes. Take the p−1 speeds P,2P,...,(p−1)P and m outsider speeds with residues 1+kP mod Q for k∈K (arbitrary positive lifts). The exact core maximum 1/p is witnessed at every t=j/Q, p∤j. Write j=y+bP, 0<y<P, p∤y, b∈F_p, a=y mod p. Let H=F_p\K and h=|H|.

The outsider k has residue y+P(b+ka mod p). At threshold 1/p only top digits 0 and p−1 are forbidden (y nonzero). Hence common survival is equivalent to the **ordered missing-slope pair**
```
-b ∈ aH,  -b-1 ∈ aH.
```
For each ordered pair x,z of distinct missing slopes there is precisely one a∈F_p^* with a(x-z)=1 and b=-ax. Each a occurs p^(e-2) times in the low register y. Therefore the entire named common-crest witness bank has exact cardinality
```
p^(e-2) h(h-1).
```
This counts actual rational times, not abstract free residue assignments. Its first empty case is m=p−1, rather than the naive two-block occupancy threshold (p+1)/2. For m=p−2 exactly 2p^(e-2) witnesses survive. The law extends unchanged to outsiders u+kP with a fixed common p-unit u: change the time index bijectively by multiplying by u mod Q, which preserves the crest bank and rescales K by u^(-1) mod p.

The per-low-residue profile is sharper than the total: at a fixed a it is the number of ordered pairs (x,z)∈H² with x-z=a^(-1). Thus the difference multiset of H, not only |H|, determines *where* the survivors occur. A difference-set design gives perfectly balanced occupancy if it exists; it is not required for existence of some witness.

## One more rung changes the extinction threshold
At threshold 1/(p+1), on the same crest bank, the lower top digit is forbidden iff y<pP/(p+1); the upper top digit iff P-y<pP/(p+1). In the central band both forbidden digits remain, so the count per y is the missing-pair count above. In either outer band only one forbidden digit remains, so precisely h top lifts survive. There is never a band with neither forbidden digit.

For e=2 all p−1 possible y lie in the central band, hence the extinction threshold is again p−1 slopes. For e>=3 the outer bands contain p-units, and complete extinction now requires all p slopes. In particular for m=p−1 the crest is empty at its exact maximum but has precisely
```
2*(floor(P/(p+1))-floor(P/(p(p+1))))
```
survivors at 1/(p+1), one per outer p-unit y, for the original common residue 1. At e=3 this is 2(p−1); e=4 it is 2(p−1)^2. For common residue u, the time relabeling above preserves their count. Thus a single additional p-adic rung repairs a full maximum-crest blockade without changing the number of missing slopes.

Example p=7: core 6 speeds and six same-residue outsiders (12 total), e=2 crest blockade at 1/7 and 1/8; e=3 the 1/7 crest remains blocked but exactly 12 witnesses reappear at 1/8. With 5 outsiders exactly 2*7^(e−2) maximum crest witnesses remain. This is a restricted physical dispatch; failure on the crest does not disprove a lonely-runner threshold, and no unrestricted LRC(14) proof is claimed.

## Checks
1528 subset/rung cases, 1,223,920 literal time checks at each threshold (2,447,840 total); exhaustive slopes for p=3,5,7 at e=2..4, 256 deterministic masks per rung p=11,13 at e=2,3. Integer residue tests only. Replay:
```js
for(let p of [3,5,7,11,13])for(let e=2;e<=(p<=7?4:3);e++){
 const P=p**(e-1),Q=p*P,lim=p<=7?1<<p:256;
 for(let it=0;it<lim;it++){
  let mask=p<=7?it:it===lim-1?(1<<p)-1:((it*11939)^(it<<5))&((1<<p)-1);
  let K=Array.from({length:p},(_,k)=>k).filter(k=>mask>>k&1),H=Array.from({length:p},(_,k)=>k).filter(k=>!(mask>>k&1)),h=H.length;
  let peak=0,weak=0,E=0;
  for(let y=1;y<P;y++)if(y%p){
   let a=y%p,L=(p+1)*y<Q,R=(p+1)*(P-y)<Q,S=new Set(H.map(x=>x*a%p));
   E+=L&&R?[...S].filter(x=>S.has((x+p-1)%p)).length:h;
   for(let b=0;b<p;b++){
    let ok=true,okW=true;for(let k of K){let r=y+P*((b+k*a)%p),d=Math.min(r,Q-r);if(p*d<Q)ok=false;if((p+1)*d<Q)okW=false;}
    peak+=+ok;weak+=+okW;
   }
  }
  if(peak!==p**(e-2)*h*(h-1)||weak!==E)throw Error("lift");
 }
}
```

## Connections
Three archive roots: S10 exact two-clock merger, S288 first-offset label sharpness, S13 moment and false-reflection detector. Peer KPS S90's all-order switch board recovers named odd-cycle counts and peer S213's orphan tariff both retain separate incidence witnesses; here the two missing slopes are genuinely ordered named witnesses, not a mere total occupancy. Their binomial factor h(h−1) is an exact counterpart of directed off-diagonal edges in the missing-slope tournament dictionary. The prime-power address is a marked multiplication-table register; collapsing it to raw gcd or just the aggregate CRT rank would erase the repaired outer band. The scale-normal incoherent residual of corrected THM-758 is still open.
