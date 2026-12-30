# Budgeted ternary trie: 5,045 physical odd rails with harmonic contraction at depth 26

The [55-rail exact reduction](https://github.com/eliottcassidy2000/each-problem/commit/2add34c66ac1a74e112a9427fead75a585ddc40c) prices each semantically valid odd boundary rejoin u=r+2^m t -> v+3^i t on its named target class modulo 3^i, with charge max(v/r,3^i/2^m). It also includes the even 3:4 rail at target multiples of3. We extend the compiler without evaluating all 3^K target residues. The new algorithm works for any finite horizon; the exact depth26 test accepts 5045 of 5061 candidate rails, preserving all 55 previous certificates. The maximum total tariff is 57955501/67108864 = .86360426247 <7/8, including the even rail. Thus the same geometric physical normal-form reduction applies, now with all accepted affine families.

## Ternary reverse prefix tree

At node (v mod3^i), store the sum w of the upper charges of accepted rails ending there. Store max = w + max(child.max), treating missing children as zero. This is exactly the largest accumulated root-to-infinite-ray cost in the subtree, because an unoccupied child permits arbitrary extension at zero further cost. Start with even rail charge3/4 at the residue0 mod3 (overcounting safely; actual target divisible6). Round odd edge ratios upward to denominator 2^M. Process odd rejoin prefix cylinders by increasing m and increasing r within m, as in the audited base compiler. To add a rail, the necessary and sufficient test for preserving cap7/8 **in this rounded majorant** is anc + max(node) + g <=7/8, where anc is sum of ancestor weights and g the new charge. Only the affected branch can increase; the previously established global bound handles all other targets. Update ancestors after acceptance. Each insertion uses O(i) visits and at most i new nodes, instead of scanning the exponentially many target residues. Rejected rails remain in the uncompressed normal-form bank; they are not declared failures or bad states.

## Exact replay

```js
const M=26,den=2**M;
let hits=[],merged=0,covered=0,remaining=0;
function visit(m,r,a,b,i,j){
  const x=a%2,y=b%2;
  a=x?(3*a+1)/2:a/2; b=y?(3*b+1)/2:b/2;i+=x;j+=y;
  if(i===j&&a===b){merged+=2**(M-m);return;}
  const v=(Math.min(a,b)-1)/729;
  if(i===j&&Math.abs(a-b)===1&&Number.isInteger(v)&&
     v>=1&&v<r&&3**i<2**m){
    hits.push({m,r,v,i,flip:a>b});covered+=2**(M-m);return;
  }
  if(m===M){remaining++;return;}
  visit(m+1,r,a,b,i,j);
  visit(m+1,r+2**m,a+729*3**i,b+729*3**j,i,j);
}
visit(1,1,730,731,0,0);
hits.sort((a,b)=>a.m-b.m||a.r-b.r);
if(hits.length!==5061||merged!==18957433||covered!==126285||
   remaining!==14470714)throw Error('census');
const node=()=>({w:0,max:0,c:[null,null,null]});
let root=node();root.c[0]=node();
root.c[0].w=root.c[0].max=3*den/4;root.max=3*den/4;
let accept=[],rejected=[],cov=0;
for(const w of hits){
  const mod=3**w.i,g=Math.max(mod*2**(M-w.m),
    Number((BigInt(w.v)*BigInt(den)+BigInt(w.r)-1n)/BigInt(w.r)));
  let n=root,anc=0,path=[root],v=w.v;
  for(let z=0;z<w.i;z++){
    anc+=n.w;const d=v%3;v=Math.floor(v/3);
    if(!n.c[d])n.c[d]=node();n=n.c[d];path.push(n);
  }
  if(anc+n.max+g<=7*den/8){
    n.w+=g;
    for(let j=path.length-1;j>=0;j--){
      const p=path[j];p.max=p.w+Math.max(...p.c.map(c=>c?.max??0));
    }
    accept.push(w);cov+=2**(M-w.m);
  }else rejected.push(w);
}
if(accept.length!==5045||rejected.length!==16||cov!==126169||
   root.max!==57955501||accept.filter(w=>w.m<=19).length!==55)
  throw Error('budgeted trie');
```
For M=26, every state computed at a least representative r<2^26 is bounded by (729*2^26+3)*(3/2)^26<2^53, and all tariff operations are exact integers or explicitly rounded BigInt ratios. The actual physical semantic proof and the bounded harmonic inverse tree carry over unchanged. There are 33,554,432 odd residues at this depth, of which 18,957,433 merge outright and 126,169 are covered by accepted rails. The remaining 14,470,830 include the rejected rail cylinders. Neither those syntactic normal forms nor the actual failure normal forms are shown summable. An endless version can use exact rational tariffs and a fixed cap, as a well-defined prefix-bank rule. The finite replays round on a horizon-dependent denominator 2^M, so nesting across independently recomputed horizons is not asserted. Accepting indefinitely many rails does not imply all actual integers are reduced by some rail.

The new mathematical object is a sparse arithmetic-target trie with uniform load control; it is the inverse analogue of a prefix-free 2-adic parity tree. In the unrounded slope currency each rail's ternary-average cost is exactly 2^-m (3^i cancels its class measure 3^-i), and the source cylinders are disjoint. This average is not enough to control a pointwise maximum, which is why the explicit target-prefix budget is needed. No full Collatz conclusion.


**Independent audit:** full depth-26 census and all charges were independently computed using an O(5061²) scan over comparable residue classes rather than the trie. Exactly 5,045 accepted, 16 rejected, 126,169 covered residues and maximum 57,955,501 reproduced; the prior 55 rays remain. The normalization and finite-state bounds pass. The infinite-rule scope is clarified above.