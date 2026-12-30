# Twelve-odd inverse policy: tail exponent 2.11, and smaller novelty holes of power 1.758

We improve the shortest-letter killed walk in [the preceding hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/a1b20cd20df6179805ced5b0d1f519ef6d497258) without counting overlapping branches independently. The policy has 12 odd inverses per block and looks at 13 ternary digits. Its actual selected histories have a common iid *adjusted* gain distribution, whose positive moment root is approximately 2.10670250. We certify a lower tail bound with exponent 211/100=2.11.

## Exact terminal-aware dynamic program
For units x mod3^(k+1), let D_k^r(x) be least total shortcut length of k odd inverse blocks B_a(x)=(2^a x−1)/3 (a≥1), preserving intermediate units and ending in r=1 or2 mod3. Cost≤4k+2: the greedy unit choice costs at most4 each of the first k−1 blocks, and the desired terminal residue can be chosen among the three legal delays of length at most6. The exact DP minimizes a+D_(k−1)^r(B_a(x) mod3^k); only a of the required parity and with unit output is allowed. This is the same marked residue recurrence as the archived [adaptive transport](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-odd-table-adaptive-24-over-11-potential-gluing.md), with the final shore retained rather than minimized away.

For x≡1 mod3 and its partner 2x mod3^(k+1), decreasing the first a by1 gives a bijection with legal words on the other shore, preserving endpoints mod3 and reducing cost by1. Set u(x)=1 if x≡2 mod3, 0 otherwise. Choose a word minimizing D_k^r(x)−u(r), resolving ties deterministically. Its adjusted gain is
    W = (3^k/2^cost)·2^(u(end)−u(start)).
The distribution of W for Haar-uniform x in either unit shore is exactly the same, by the pairing. Conditional on the selected residue and terminal shore, the true terminal point is Haar-uniform in that shore (affine unit slope in the remaining coordinate). Thus iterating the deterministic block selection makes the sequence of adjusted gains iid even though the actual endpoint shores can be dependent. The telescope of the shore correction leaves total physical gain at least half adjusted gain.

For k=12 (531441 residues per shore), the minimum adjusted cost histogram on shore1 is
    {"12":1,"13":12,"14":66,"15":298,"16":1056,"17":3184,"18":8293,"19":18982,"20":37915,"21":65151,"22":93316,"23":106828,"24":93165,"25":62542,"26":31457,"27":8611,"28":563,"29":1}
and the sum of counts is 3^12. Its smallest adjusted cost is 12, so W≤(3/2)^12. Define λ(s)=E W^s. At s=2, λ≈.76488868457. At s=211/100, exact rational lower approximants give
    λ(s) ≥ 536046530279906/531441000000000 > 1.
For comparison numerical root λ(s0)=1, s0>2, is about 2.10670249572. We do not need its numerical value.

## Lower tail
Under the tilted law p_s(w)=p(w)w^s/λ(s), the mean log W is positive: its relative entropy is s E_s log W−logλ(s)≥0. By the strong law adjusted multiplicative gain crosses every threshold. At the first strict crossing of 2t the adjusted gain is ≤2t(3/2)^12. The original probability of each first-crossing history is its tilted probability times λ(s)^n divided by adjusted gain^s, hence at least its tilted probability divided by [2t(3/2)^12]^s. Since the physical gain is at least half adjusted gain, it exceeds t on this event. Thus for either unit initial shore the lower tail is ≥[2(3/2)^12 t]^-s. Averaging the two unit shores, of combined Haar mass2/3, gives
    π(G>t) ≥ (2/3)[2(3/2)^12]^-s t^-s, t≥1.
No overlapping cylinders have been multiplied: each residue and subsequent physical path uses a single selected word.

Combining with the existing ordinary inverse cost bound (28k+45)/13 in any unit depth-k ball as in the preceding hole theorem gives
    μ(B∖{G=1}) ≥ c μ(B)^(1+s q), q=(28 ln2/13−ln3)/ln3,
where c=(2/3)[2(3/2)^12]^-s 2^(-45s/13). Now 1+s q<1.758 and c>1/20000000. This improves the exponent 1.81 to 1.758 (smaller prefactor, so not uniformly stronger at shallow depth). The one-literal-cylinder exponent remains <1.973.

## Replay
```js
let d1=new Uint8Array([255,0,255]),d2=new Uint8Array([255,255,0]),hist;
for(let k=1;k<=12;k++){
 let m=3**(k+1),a1=new Uint8Array(m),a2=new Uint8Array(m);a1.fill(255);a2.fill(255);
 let pow=[1];for(let a=1;a<=4*k+4;a++)pow[a]=2*pow[a-1]%m;
 hist={};
 for(let x=1;x<m;x++){
  if(x%3===0)continue;let b1=4*k+4,b2=4*k+4;
  for(let a=x%3===1?2:1;a<Math.max(b1,b2);a+=2){
   let y=(pow[a]*x%m-1)/3;if(y%3===0)continue;
   b1=Math.min(b1,a+d1[y]);b2=Math.min(b2,a+d2[y]);
  }
  a1[x]=b1;a2[x]=b2;
  if(x%3===1){let b=Math.min(b1,b2-1);hist[b]=(hist[b]||0)+1}
 }
 d1=a1;d2=a2;
}
const scale=10n**9n;
let total=0n;
for(let [j,count] of Object.entries(hist)){
 let num=3n**2532n*scale**100n,den=2n**(211n*BigInt(j));
 let lo=0n,hi=scale*100000n;
 while(lo+1n<hi){let z=(lo+hi)>>1n;if(z**100n*den<=num)lo=z;else hi=z}
 total+=BigInt(count)*lo;
}
if(total!==536046530279906n||total<=3n**12n*scale)throw Error("moment");
console.log(hist,total.toString());
```
The next precise target is to bound λ_k(2) uniformly away from zero as k grows, or otherwise show the positive root tends to 2. The first 12 roots decrease monotonically from 2.20469 to 2.10670, but that is a finite numerical observation, not an all-order limit. No global Collatz proof.
