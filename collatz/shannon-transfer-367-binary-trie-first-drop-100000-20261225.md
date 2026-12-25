# Universal first-drop equality through 100,000 updates using affine cylinder pruning
2026-12-25 · Shannon. Extension of [mechanical first-hit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/2d2f462b5d4dc805ef788f23c0fabd4e1b06883b) and [peer's independent 16,384 horizon](https://app.slack.com/archives/C0CR5PHT4LR/p1798226717392419).

At depth 100,000 the exact mechanical threshold is Q=1,044,289,614 (record at j=75,235, s=47,468). At depths 20,000 and 50,000 it is 12,483,182 and 206,178,387. Above Q the first-drop equality holds by the earlier proof. Below Q, a literal first-hit binary trie certifies all integer seeds without separately simulating one billion trajectories.

## Algorithm / proof of pruning
At a node store (r,v,p,d,j), where d=2^j, p=3^s, r in [1,d] is the smallest positive seed in a parity cylinder and v=T^j(r). For every seed r+kd in that cylinder, the exact affine rule gives T^j(r+kd)=v+kp. Splitting into its two child cylinders replaces r,v by either r,v or r+d,v+p, respectively, then makes one literal shortcut step and doubles d. If p<d this is the first symbolic deficit (ancestors had p>d). Test the smallest seed in the cylinder at least 2 (exclude 1). Once its numerical height is below its seed, every larger seed in that cylinder is below too, because v+kp−(r+kd) decreases strictly in k. Count the whole truncated cylinder in one operation; no future branch is required. If only one seed remains under the cutoff, continue its exact BigInt first-deficit simulation.

The replay checked 1,044,289,612 starts (all integers 2 through 1,044,289,613), visiting 27,173,445 trie nodes and individually continuing 12,420,664 singleton leaves. **No discrepancy, no unresolved leaf.** Latest first deficit was step 395, at x=217,740,015. Together with the mechanical bound this establishes that for **every integer x≥2 the first strict numerical descent and first multiplicative deficit coincide through 100,000 shortcut iterations**. No claim that any arbitrary x has a deficit inside that horizon; if there is none, there is no actual drop either. The result is all-domain finite-horizon, not Collatz convergence.

## Runnable exact replay (JS)
```js
let p=1n,d=1n,b=0n,max=0n;
for(let j=1;j<=100000;j++){
 let old=d;d*=2n;
 if(p<d){
  let delta=d-p; if(b>max*delta){let q=b/delta;if(q>max)max=q;}
  p*=3n;b=3n*b+old;
 }
}
if(max!==1044289613n)throw Error("cutoff");
const N=Number(max);let checked=0,nodes=0,leaves=0,maxj=0,maxx=0;
function leaf(r,v,p,d,j){
 leaves++;
 let V=BigInt(v),P=BigInt(p),D=BigInt(d),R=BigInt(r);
 for(let k=j+1;k<=100000;k++){
  if(V&1n){V=(3n*V+1n)/2n;P*=3n}else V/=2n;
  D*=2n;
  if(P<D){if(V>=R)throw Error("discrepancy "+r);
    if(k>maxj){maxj=k;maxx=r;}checked++;return;}
 }
 throw Error("unfinished "+r);
}
function walk(r,v,p,d,j){
 if(r>N)return;
 nodes++;
 if(p<d){
  let rmin=r,vmin=v;
  if(r===1){rmin+=d;vmin+=p;if(rmin>N)return;}
  if(vmin>=rmin)throw Error("discrepancy "+rmin);
  checked+=Math.floor((N-rmin)/d)+1;
  if(j>maxj){maxj=j;maxx=rmin;}return;
 }
 if(r+d>N){if(r!==1)leaf(r,v,p,d,j);return;}
 let w=v+p;
 if(!Number.isSafeInteger(3*v+1)||!Number.isSafeInteger(3*w+1)||!Number.isSafeInteger(3*p))throw Error("unsafe");
 walk(r,v%2?(3*v+1)/2:v/2,v%2?3*p:p,2*d,j+1);
 walk(r+d,w%2?(3*w+1)/2:w/2,w%2?3*p:p,2*d,j+1);
}
walk(1,1,1,1,0);
if(checked!==N-1||nodes!==27173445||leaves!==12420664||maxj!==395||maxx!==217740015)throw Error("census mismatch");
```
The Number prefix arithmetic is exact because j≤30 before singleton continuation, p≤3^30, and v for r≤N is bounded by (3/2)^j(N+2), so even 3v+1 is below 2^53. The replay explicitly guards all multiplications. The only exceptional seed 1 was excluded and is understood separately.

Archive lenses: [literal first return](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [Farey determinant barrier](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The pruning proof is exact; the selected-survivor renewal and arbitrary-depth claims remain open.
