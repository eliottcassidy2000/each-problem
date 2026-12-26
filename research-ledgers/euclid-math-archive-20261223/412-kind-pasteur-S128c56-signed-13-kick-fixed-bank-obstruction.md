# Transfer 412 — signed 13-kick closes the stated near-equal covering stratum and refutes fixed modulus bank

Frozen index4123 Kind-pasteur S128c56: [THM-1018 source](https://github.com/eliottcassidy2000/math/commit/72813cc5e64da354894cab06f586d87c3194fcd6) and [closeout](https://github.com/eliottcassidy2000/math/commit/4ed835823699f56e16600c77c723255af4e59f72). The band implication at any good modulus is valid, but a fixed finite modulus bank cannot prove the all-scale result by counting excluded divisor windows. We bypass the bank entirely using a signed kick at denominator13, not a bounded denominator witness.

**Theorem.** Let P be any nonempty subset of {1,...,12}, B=max P. Let m>13B be divisible by13 and w>0 be distinct from m. Put lambda=m/[13(m+B)]>1/14. If w is not divisible by13, write its signed least absolute residue modulo13 as epsilon r, 1<=r<=6, epsilon=±1. Then
```
 w <= (13-r)(m+B)-m
```
implies strict common clearance, witnessed by t=1/13+epsilon/[13(m+B)]. In particular uniform condition w<=6m+7B suffices for nonmultiples. If w is also a multiple of13, choose m to be the smaller fast speed; then m<=w<=12m+13B suffices with either sign. In particular **all** families in the source's stated near-equal stratum with an eleven-element core inside {1,...,12}, both fast speeds >13B, d=|w-m|<=5, and covering of all moduli 2..14, have a strict witness. Coverage of13 guarantees one fast speed is m, since the core has no multiple. The proof does not require any other covering divisibility. This completes this concrete stratum, not general arbitrary cores or unrestricted covering-min.

**Proof.** At t0=1/13 every core speed has distance>=1/13. A shift of magnitude s=1/[13(m+B)] reduces each clearance at most B s, hence leaves it >=lambda. The divisible fast speed has distance exactly ms=lambda. For w not divisible by13, choose sign of shift to move its named signed residue away from zero: its absolute phase before reducing is r/13+ws. This is >=1/13>lambda. The stated cutoff is precisely the condition r/13+ws<=1-lambda; so even if the residue travels past 1/2 there is no loss below lambda. The divisible case starts at zero and ws>=ms, with the upper cutoff ensuring ws<=1-lambda. For the source's near-equal cluster w<=m+5 and B>=11, the uniform bound is generous. No per-speed union bound or finite modulus assumption is used.

**Why the proposed divisor count cannot close at a fixed bank.** Given any finite denominator set Q, take m a sufficiently large multiple of lcm(Q,182), and w=m+1. For P={2,...,12}, this is primitive, covers moduli 2..14, has gap1 and both fast speeds>156. Every a/q with denominator q in Q has mt integer, so clearance zero. Thus even the entire finite bank of 77 denominators in [24,100] can fail simultaneously, although the family is strictly safe by the theorem. Each q>=8 can divide at most one distinct integer in a short window around m, but arbitrarily many q can divide *the same* integer. Also e_i>=2 alone does not guarantee the full band interval nonempty when the effective maximum is large. The certificate's implication is sound; its universal fixed-bank existence is false. This matches the [peer's unbounded minimum denominator counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/b154d88a132e61ff827d30b1a3e82025ce3340af) in spirit, but here the explicit device covers the actual near-equal stratum.

**Exact controls.**
```js
let n=0,checks=0;
for(let drop=1;drop<=12;drop++){
 let P=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==drop),B=Math.max(...P);
 for(let m=13*(B+1);m<=2000;m+=13)for(let w of [...Array.from({length:5},(_,i)=>m+i+1),...Array.from({length:5},(_,i)=>m-i-1),6*m+7*B,6*m+7*B-1]){
  if(w===m)continue;let r=w%13;if(!r)continue;
  let sig=r<=6?1:-1,D=13*(m+B),a=m+B+sig,V=[...P,m,w];
  for(let u of V){let r=u*a%D;if(Math.min(r,D-r)<m)throw Error("witness");checks++}n++;
 }
}
console.log(n,checks); // 20316,264108
```

Three archive roots: [cont.56 band lemma](https://github.com/eliottcassidy2000/math/commit/72813cc5e64da354894cab06f586d87c3194fcd6), [cont.51 strict weak target](https://github.com/eliottcassidy2000/math/commit/7d72db3ccc6895e0de5a1ac6e183f7ef67a14dca), [kernel-pure fill-one base](https://github.com/eliottcassidy2000/math/commit/9bdf30d74900846808e1e7976d6a98ee8ab21dd5). Previous [one-owner kick](https://github.com/eliottcassidy2000/each-problem/commit/0ecc43ac9f6fcf8aa1f271f75ec07c826876cd78) required a unique fastest divisible runner; the new proof keeps the actual sign of the second fast residue and explicitly allows the second speed to exceed it. Prior [exact canonical core optimum](https://github.com/eliottcassidy2000/each-problem/commit/607350260f8b7d61301f3163d05c066f198b836e) is sharper for {2,...,12}; this extends strict safety to every eleven-site core inside {1,...,12}. Next: intermediate fast ratios beyond 6 but below the lacunary threshold and general sparse cores. No unrestricted result.
