# True previous-block membership sharply prunes the adaptive adjacent inverse

Use the [519-chart first expanding adjacent return](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9), which permits reversal. Write a chart r as x=r₀+N_r t ↦ b_r+A_r t with N_r=2^h and A_r=3^k. All b_r lie in (0,A_r) and are 1 mod 3. The [raw-mod-three and asynchronous shear results](https://github.com/eliottcassidy2000/each-problem/commit/74bae994d6c563c6fe9eda44ccc4660556689801) have one-step maximum 22 and maximum 12 with a putative predecessor 1 mod 3. These maxima do not survive a test of actual earlier membership: the common maximizing endpoint 690092746 has no two-block history.

## Exact two-block deck

The maximum number of distinct *immediate* predecessors that have at least one earlier macro predecessor is exactly 3. If one requires the two-block seed to be 1 mod 3, the maximum is exactly 2. In particular, the latter bound applies to any fixed depth at least two with initial gate, and to all histories of depth at least three even with no gate at the original seed. The immediate predecessors are distinguished from entire backward words; several two-block histories may have the same immediate predecessor.

For earlier chart s, the complete output progression is y≡B_s mod 3^j, where j=k_s+g, g=0,1. For g=0 use B_s=b_s. For g=1 require the earlier input to be 1 mod 3, so B_s=b_s+A_s((1−s₀)N_s^−1 mod 3). For a later chart r, the exact final residue and modulus are:
```
t₀ = (B_s−r₀) N_r^−1 mod 3^j,
Y = b_r+A_r t₀,     modulus = 3^(k_r+j).
```
These congruences are sufficient at sufficiently large positive endpoints: the free quotient can be increased until both inputs are positive, and all residue choices then execute the actual first-return rule. For an upper bound they are necessary even at small endpoints. A point in the union of these cylinders has the last labels attached at all occupied ancestors in the nested ternary residue tree. Thus it is enough to OR the labels at each stored cylinder with all its ancestors and take the largest cardinality. Different labels at a common physical endpoint give different immediate predecessors because the input prefix cylinders are disjoint.

The ungated record is attained at y=1509293549014 by immediate predecessors 942244532350, 837550695421, 1323536901406; earlier predecessors are respectively 882357934270, 697171701150, 1160642295550. Each is verified by literal branch lookup. The gated record is attained even by two genuine three-block histories:
```
3525858233682598 → 4020707757496510 → 4293597590646910 → 6877513132869724
5571726591498430 → 5949885769339390 → 6031061636244766 → 6877513132869724
```
There are thus real overlapping backward histories, not just residue overlap. Their existence says nothing about unbounded backward length. Most importantly, the decrease 12→2 does not show that the least forward seed grows without bound: such growth would itself exclude infinite positive membership of this bank.

## Compact replay

Regenerate R using the pinned 519-chart proof, through the line before its Nmax declaration. In that array each record has integer r,b,k and BigInt N,A.
```js
const P=Array.from({length:38},(_,i)=>3n**BigInt(i));
const md=(x,m)=>(x%m+m)%m;
function iv(a,b){let x=1n,y=0n,m=b;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}return md(x,m)}
for(let g of [0,1]) {
 let L=P.map(()=>new Map()), I=R.map(r=>P.map(m=>iv(r.N,m)));
 for(let [i,r] of R.entries()) for(let s of R){
  let k=s.k+g, B=BigInt(s.b)+s.A*(g?md((1n-BigInt(s.r))*iv(s.N,3n),3n):0n);
  let Y=BigInt(r.b)+r.A*md((B-BigInt(r.r))*I[i][k],P[k]),m=L[k+r.k];
  m.set(Y,(m.get(Y)||0n)|(1n<<BigInt(i)));
 }
 let best=0;
 for(let [k,m] of L.entries()) for(let [Y,B] of m){
  let z=B,c=0;
  for(let j=14+g;j<k;j++) z|=L[j].get(Y%P[j])||0n;
  while(z){++c;z&=z-1n}
  best=Math.max(best,c);
 }
 if(best!==3-g) throw Error("reverse count");
}
```
