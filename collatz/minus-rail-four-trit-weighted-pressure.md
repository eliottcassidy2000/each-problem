# Four-trit pressure certificate on the minus inverse rail

Extends Euler's [.688 bracket](https://github.com/eliottcassidy2000/each-problem/commit/45da9c488bc7761a0c6ad287c83aa70036ed2afc) and Shannon's [.669 bracket](https://github.com/eliottcassidy2000/each-problem/commit/357a5252de99f64c33b8cdb1b679b73700a5aec2). For the stabilized excess coefficients defined in [the original bracket](https://github.com/eliottcassidy2000/each-problem/commit/bb4835ef6bb70d404c91c34c4ea3813a96293ff0), we now have a_e=O((1+e)^2 2^(.646e)); therefore 2^(-.646) ≤ R ≤ 2^(-.51). Ordinary Collatz is not resolved.

**Weighted block.** Put z=71/100. For a positive integer unit N modulo 3, the reverse rule is N'=(2^k N+1)/3 (the scaled rule with +4 is conjugate modulo every power of 3 by division by 4). Retain only unit-to-unit steps. Give unit residues modulo 81 the strictly positive weights w in the certificate below, zero on nonunits. The seven-step weighted sum is at most (11891/10000)^7 w(N mod 81), uniformly in N. This is much stronger than bounding the unweighted worst seven-step bank. The finite certificate reads 118098 unit states modulo 3^11; the weights are merely a proposed rational positive supersolution, not an assumption of independence or a claim of optimality.

To evaluate: store ceil-scaled weights at m=81, then lift precision by a factor 3 per step. The successor residue modulo m is ((2^k N+1) mod 3m)/3, whenever integral. After k=96 charge every omitted exponent by the upper geometric sum z^96/(1-z) times old maximum. All arithmetic rounds upward to integer units of 10^-12. The maximal final weighted ratio is 1749722400436/521122000000 at residue 143932. The final exact inequalities check the whole state bank, not only this reported maximizing residue.

Peel off a possible terminal nonunit and the fewer than seven leftover steps; each costs a bounded factor in weighted generating mass since min positive weight >0 and geometric exponent mass is finite. Thus N_(h,e) ≤ C(100/71)^e (11891/10000)^h. For h≤.606e, this is O(2^(.646e)). For h>.606e, use Euler's [critical nonrepeating inverse mass](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5) to get N_(h,e) ≤ C(1+h)2^e(2/3)^h = O((1+h)2^(.646e)). The bounded-excess stabilization gives only O(1+e) eligible lengths, including the fixed departure prefix adjustments. This proves the claimed bracket.

```js
const w=[0,1000000,221778,0,312363,736812,0,892894,439948,0,1037763,319577,0,316655,462616,0,619645,562472,0,539300,263179,0,450108,347637,0,847713,445993,0,651571,226795,0,355201,522282,0,792214,449901,0,895481,369997,0,370674,710000,0,704623,633955,0,489630,224825,0,399355,382903,0,628159,601877,0,1021486,252192,0,319430,635792,0,1033768,500282,0,735609,283542,0,427332,725255,0,633663,733975,0,601218,303406,0,521122,426865,0,735319,522077];
const D=10n**12n,U=96,ceil=(a,b)=>(a+b-1n)/b;
let pow=[D];
for(let k=1;k<=U;k++)pow.push(ceil(71n*pow[k-1],100n));
let m=81,pr=w.map(x=>BigInt(x)*10n**6n),mx=pr.reduce((x,y)=>x>y?x:y);
for(let b=1;b<=7;b++){
 let n=3*m,a=Array(n).fill(0n),p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 let tail=ceil(pow[U]*mx*100n,29n);mx=0n;
 for(let y=1;y<n;y++)if(y%3){
  let s=tail;
  for(let k=1;k<=U;k++){
   let x=(p[k]*y+1)%n;
   if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3];
  }
  a[y]=ceil(s,D);if(a[y]>mx)mx=a[y];
 }
 pr=a;m=n;
}
for(let y=1;y<m;y++)if(y%3){
 let d=BigInt(w[y%81])*10n**6n;
 if(!(pr[y]*10000n**7n<d*11891n**7n))throw Error("weighted block "+y);
}
if(!(3n**606n>2n**960n))throw Error("long split");
if(!(100n**1000n*11891n**606n<71n**1000n*10000n**606n*2n**646n))throw Error("short split");
```

Three archive prompts: [depth-width tradeoff](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e) motivates retaining additional state to reduce width; [ruler-point obstruction](https://github.com/eliottcassidy2000/math/commit/5f9be3977a1beed9629e17b2b9c0c35ac89db076) warns that a coarse grid cannot preserve a marked phase; [unit-residue condition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2817-from-klein-2026-07-24-klein-s424-new-proved-necess.md) emphasizes testing every unit, not an average one. These are proof-design analogies, not transferred claims about LRC or path counts. Exact growth exponent remains open.
