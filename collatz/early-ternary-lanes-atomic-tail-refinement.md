# Carry the early ternary lanes: a sharper unconditional atomic tail bound

The [previous forward/inverse join receiver](https://github.com/eliottcassidy2000/each-problem/commit/b4bd95010125107acf4405c27ef1ec5e96480469) only enabled the 81-residue inverse cap after four odd forward steps, when the residue is constant throughout each binary cylinder. Before then it used the conservative verified base B=2^30. This note retains the early ternary lane rather than averaging or ignoring it.

**Result.** Using exactly the same forward depth 22, inverse depth 4, e<=5, verified base, and canonical weighting, the actual atomic failure mass is below 7.81*10^-11 (previous 7.99177648*10^-11). More importantly the method permits arbitrary early ternary cap information without splitting every cylinder permanently. There is no new convergence implication: the unpruned mass is still not proved to vanish.

## Exact marked transport

At prefix k, let r∈[1,2^k] be the representative, p=2^k, y=T^k(r), a=3^odd count. For input residue t mod81, write n=r+p j, so j≡(t−r)p^-1 mod81; hence its *actual* endpoint residue is y+a j mod81. Look up the inverse cap C for that residue from the prior proof. On this lane every source n<=r+p floor((C−y)/a) in the current cylinder is certified. Store the greatest such source bound for each lane. As in the prior proof, all thresholds are sound because the underlying inverse certificate is a genuine positive ancestor from the verified base, not just a congruence hit.

Once a>=81, all lanes have the same endpoint residue. The newly obtained common source cutoff may dominate all previous lane cutoffs. If so forget the early lane array entirely; all future descendants inherit the stronger common bound. Otherwise keep the early maxima. This gives a literal state compression with no assumptions on failure distribution.

At depth22 enumerate only canonical odd cylinders r not5 mod8. Each unmarked leaf is one progression of step p; a still-marked leaf has 81 disjoint progressions of step 81p, one per actual lane. Charge each arithmetic tail by 1/N^2+1/(pN) with the appropriate step p, rounded UP to units 2^-78. This is the same mathematical integral upper bound as before. For absolute cutoff heights above 2^52 clip DOWN to 2^52 (safe, though it can lose a small amount of certification); this prevents an unsafe large intermediate. For any first uncertified N the clipped cutoff is sound and N is a safe integer.

Exact replay: 1,164,963 unmarked canonical leaves and 407,901 marked leaves (33,039,981 individual ternary lanes). Total canonical bound numerator 16,594,900,299,031 in units 2^-78. Multiply by (64/45)(1+1/B) as before to upper-bound the actual quadratic mass by 7.809126290428093e-11.

## Replay

```js
const B=2**30,Q=4,D=3**Q,K=22,S=2n**78n,LIM=2**52;
const cap=Array(D).fill(B);function words(q,A,b){if(q){let den=3**q,H=Math.floor((B*den-b)/A);if(H>B){for(let r=0;r<D;r++)if((A*r+b)%den===0)cap[r]=Math.max(cap[r],H)}}if(q===Q)return;for(let e=1;e<=5;e++)words(q+1,A*2**e,b*2**e-3**q)}words(0,1,0);
const inv=[1];for(let k=1;k<=K;k++)inv.push(inv[k-1]*((D+1)/2)%D);
let canonical=0n,split=0,unsplit=0,lanes=0;
function charge(N,P){if(!Number.isSafeInteger(N)||N<=B)throw Error("threshold "+N);let x=BigInt(N),d=BigInt(P);return (S+x*x-1n)/(x*x)+(S+d*x-1n)/(d*x)}
function cutoff(r,p,L){return L>Math.floor((LIM-r)/p)?LIM:r+p*L}
function go(r,y,a,p,k,common,arr,hi){
 if(k>=3&&(r%2===0||r%8===5))return;
 const ell=Math.floor((B-y)/a);common=Math.max(common,cutoff(r,p,ell));
 if(a>=D){const C=cap[y%D];common=Math.max(common,cutoff(r,p,Math.floor((C-y)/a)));}
 else {let next=null,top=hi;
  for(let t=0;t<D;t++){const j=((t-r)%D+D)%D*inv[k]%D,C=cap[(y+a*j)%D],cut=cutoff(r,p,Math.floor((C-y)/a)),old=arr?arr[t]:B;if(cut>old&&cut>common){if(!next)next=arr?arr.slice():Array(D).fill(B);next[t]=cut;top=Math.max(top,cut)}}
  if(next){arr=next;hi=top}}
 if(common>=hi){arr=null;hi=B}
 if(k===K){let w=0n;
 if(!arr){unsplit++;const N=r+p*Math.max(0,Math.floor((common-r)/p)+1);w=charge(N,p)}
 else {split++;lanes+=D;for(let t=0;t<D;t++){let j=((t-r)%D+D)%D*inv[k]%D,rr=r+p*j,P=p*D,cut=Math.max(common,arr[t]),N=rr+P*Math.max(0,Math.floor((cut-rr)/P)+1);w+=charge(N,P)}}
 canonical+=w;return}
 for(let b=0;b<2;b++){const x=y+b*a,o=x%2;go(r+b*p,o?(3*x+1)/2:x/2,o?3*a:a,2*p,k+1,common,arr,hi)}
}go(1,1,1,1,0,B,null,B);
if(canonical!==16594900299031n||split!==407901||unsplit!==1164963||lanes!==33039981)throw Error("bank");
if(canonical*64n*(BigInt(B)+1n)*10n**13n>=781n*45n*BigInt(B)*S)throw Error("bound");
```
All modular products on early lanes involve a<81; all dyadic prefix multipliers and values are bounded as in the earlier proof. Floor divisions involving integer caps have noninteger separation at least reciprocal of the divisor, larger than their floating division uncertainty in the given range. The cut clipping is conservative. The harmonic tail charge uses exact BigInt, so it cannot silently decrease the upper bound.
