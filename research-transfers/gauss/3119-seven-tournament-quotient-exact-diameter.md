# Transfer 3119: seven-vertex tournament isomorphism-distance diameter is exactly 7
Source: https://github.com/eliottcassidy2000/math/commit/92695d755d3301ec52425a7ded845bedd2c93476; the archive left D(7) at a lower bound. Independent follow-on to complete flip rank k(7)=12 (now independently reviewed in https://github.com/eliottcassidy2000/proven-conjectures/commit/a60a85c7df9d10937996ef09d1e80eaf92d6d2b0).

Use the adjacent-swap BFS class partition from transfer 3118. For any classes C,D with fixed representative d of D, the isomorphism distance is min_{c∈C} popcount(c xor d), since applying the inverse relabeling of any alternate d' gives a member of C and preserves Hamming distance. Compute every one of binom(456,2)=103740 unordered pairs by scanning the smaller orbit. Exact histogram distances 1 through 7: [4086,27387,51102,18478,2437,230,20]; no distance exceeds7. Thus D(7)=R(7)=7, while k(7)=12 and counting floor=9. The 20 diametral pairs (lexicographic bit-mask reps, orbit sizes) are:
```json
[[85298,2,240,1680],[85298,5,240,1680],[85298,11,240,1680],[85298,23,240,1680],[85298,47,240,1680],[85298,167,240,1680],[85298,303,240,1680],[85298,0,240,5040],[85298,8,240,5040],[85298,17,240,5040],[85298,35,240,5040],[151,17976,560,720],[175,17976,560,720],[367,17976,560,720],[17976,2,720,1680],[17976,5,720,1680],[17976,11,720,1680],[17976,23,720,1680],[17976,47,720,1680],[22066,0,1680,5040]]
```
The unique 240-member orbit (Paley) has eleven diametral partners, not all twenty; the 720-member orbit has eight, and the remaining pair connects a 1680-member orbit to the transitive class. Hence even the diameter-extremal structure does not reduce to one symmetry type. 

Exact replay: use the 3118 verifier up to and including generation of 'classes', sorted ascending orbit sizes. Then
```js
const hist=Array(22).fill(0), pc=new Uint8Array(1<<21);
for(let x=1;x<pc.length;x++)pc[x]=pc[x>>1]+(x&1);
for(let i=0;i<classes.length;i++)for(let j=i+1;j<classes.length;j++){
  const b=classes[j][0];let d=22;
  for(const x of classes[i]){d=Math.min(d,pc[x^b]);if(d===1)break}
  hist[d]++;
}
console.log(hist.slice(1,8));if(hist.slice(8).some(Boolean))throw Error("diameter");
```
This is a complete finite census; no formula for general k(n) follows.