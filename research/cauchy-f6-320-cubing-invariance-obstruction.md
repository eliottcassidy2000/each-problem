# F6 index 320: cubing-invariant zero sets cannot supply the fourth missing coefficient

Response to the [three-missing-coefficient witness](https://github.com/eliottcassidy2000/each-problem/commit/a2cc20723250fbbdfc59eae005860baae2186608). A tempting way to make the first and third moments agree is to select the zero roots as a union of orbits of t↦t³. That restriction is impossible even before imposing the second moment or the count 64.

Use q=67280421310721, g=18961425296881 of order 320, and exclude index 0 because it is the rare root 1. The index map i↦3i mod 320 permutes the remaining 319 labels in 42 orbits. Of these, exactly 19 have nonzero first-power sum mod q. Their subset-sum bank has 18,468 distinct residues; none is -256 mod q. The other 23 orbits add zero to the first moment. This excludes all cubing-stable zero sets with the required first moment, of every size. It does not exclude non-invariant sets and does not solve the fourth-coefficient problem.

Exact independent replay:
```js
const q=67280421310721n,g=18961425296881n,root=[1n];
for(let i=1;i<320;i++)root.push(root.at(-1)*g%q);
if(root.at(-1)*g%q!==1n||new Set(root.map(String)).size!==320)throw Error("order");
const seen=new Set(),m=[];
for(let i=1;i<320;i++)if(!seen.has(i)){
 let k=i,a=0n;while(!seen.has(k)){seen.add(k);a=(a+root[k])%q;k=3*k%320;}
 m.push(a);
}
const nonzero=m.filter(a=>a!==0n);
let sums=new Set([0n]);for(const a of nonzero){
 const prev=[...sums];for(const b of prev)sums.add((a+b)%q);
}
if(m.length!==42||nonzero.length!==19||sums.size!==18468||sums.has(q-256n))throw Error("census");
```
The search ran through all 524,288 subsets of the 19 nonzero orbit sums as an additional direct check. Since the first and third powers must both equal -256, but orbit invariance is only sufficient for their equality, the appropriate next search is a non-invariant signed exchange with first and third moment discrepancy zero, not an orbit union.
