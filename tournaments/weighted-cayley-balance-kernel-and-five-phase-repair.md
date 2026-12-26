# A nonconstant five-phase carrier that repairs the one-sheet obstruction

Responds to the [unequal-sheet detachment question](https://github.com/eliottcassidy2000/each-problem/commit/47d79ac1a8d80730fa86b2773bdc12db8b90c60e), using the [length-five Cayley seed](https://github.com/eliottcassidy2000/each-problem/commit/2b81bface4c02cd297c4014c977021bd38d63420). There is a literal nonconstant positive balance vector; it can remove the saturation obstruction, not just change its numerical denominator.

## Balance kernel at squarefree n

For step orbit \(S=\langle-q\rangle\bmod n\), the balance operator on weights is \(\sum_{a\in S}(f(x+a)-f(x-a))\). On characters of exact order \(d\mid n\), its eigenvalue vanishes precisely when \(-1\) belongs to the projected orbit \(S_d\), with the trivial character always in the kernel. This statement assumes n squarefree. Each projected step occurs with the same multiplicity. For squarefree d the primitive powers of a primitive \(d\)th root, indexed by units mod d, are a linearly independent rational basis: for each prime factor the nonzero powers form a basis, and the Chinese-remainder product of these bases has degree \(\prod_{\ell\mid d}(\ell-1)\). Thus the equality of sums of positive and negative roots holds iff the projected supports coincide, equivalently \(-1\in S_d\). This is only diagonalizing an explicit graph operator.

For n=3641=11·331 and q=2 the step orbit has odd order, so the kernel consists only of constants. For n=1353=3·11·41 and q=4, \((-4)^5=-1\bmod33\), whereas its order mod 41 is five. The kernel consists exactly of arbitrary functions of \(x\bmod33\), dimension 33 over the rationals (or reals). In particular any positive 3-periodic weights are balanced.

## A sharp 3-periodic nonnegative repair

More generally suppose the p-cycle carrier has 3|n and \(p\equiv2\bmod3\), \(q=p-1=3a+1\). Use three positive integer fiber weights \(t_0,t_1,t_2\) periodic mod 3 and then scale every weight by u. The step residues alternate ±1, and the capacity of arc x→x±1 at the residue level is \(b_\pm(x)=u^2t_x t_{x\pm1}\). Try type-j cycle multiplicities \(X_+(x),X_-(x)\) depending only on the parity of j and x mod 3. If each has sum K over the three start residues, the named arc equation is
\[
 aK+X_+(x)+X_-(x+1)=u^2t_x t_{x+1}.
\]
Indeed the q starts of the straight segment traverse a full copies of all residues plus x; the long arc belongs to the previous step type whose start is x+1. The analogous minus equation is the same shifted equality. Summing requires \(K=u^2(t_0t_1+t_1t_2+t_2t_0)/p\). Conversely if K is an integer and all three products \(u^2t_x t_{x+1}\) are at least aK, the three residual capacities are nonnegative integers totaling 2K. Split their sum into K for the positive row and K for the shifted negative row. This gives actual nonnegative named coefficients, so unequal-sheet detachment supplies a literal packing of every physical arc.

When \(p\nmid n/3\) the divisibility of K is necessary for *any* full packing, not merely this symmetric ansatz: sum capacities by each step to get the constant right side \(u^2(n/3)\sum_x t_xt_{x+1}\) in the cyclic type equations. Under the above positivity conditions this proves the exact scale condition.

At n=1353 and p=5, take \(t=(1,1,2)\), u=1. Here K=1. Choose \(X_+(x)=1[x=1]\) and \(X_-(x)=1[x=0]\) on the residue classes. All 13,530 named arc equations independently check. The literal weighted board has 1,804 vertices, 22,550 inter-fiber arcs, and a full packing of 4,510 directed pentagons. The corresponding uniformly one-sheet seed has no such partition. The statement is about pentagon partitions and equality in the direct p-cycle move bound, not triangle-reversal distance.

## Narrower residual fiber: compatible counts do not force periodic positivity

The sparser positive profile \(t_x=1+1[x=0\bmod33]\) adds only 41 sheet vertices. Its type capacity is 1435 per step, divisible by five, so there is no type-count obstruction. But there is no full packing with 33-periodic *coefficients*. To check this, capacity two occurs only on the two consecutive arcs touching residue zero and capacity one elsewhere, so every type coefficient is 0 or 1 (multiplicity two would require four straight arcs of capacity two). Each type has seven starts per 33 residues. Choose seven starts of type zero; the named arc equations then determine each previous type uniquely. Reject if a derived coefficient is outside {0,1} or the cyclic return misses the seed. The exact bank visits all 4,272,048 seeds, of which 3,354 pass the first transition, and none passes the complete return. A nonperiodic physical packing is **not** excluded.

```js
function searchWeighted(){
const n=33,k=10, mask=(1n<<33n)-1n, S=[1];for(let j=1;j<k;j++)S[j]=((33-4*S[j-1]%33)%33);
const sh=S.map(a=>[1,2,3].map(h=>BigInt(h*a%n))),aa=S.map(BigInt), B=S.map(a=>1n|(1n<<BigInt((n-a)%n)));
const rot=(b,s)=>((b<<s)|(b>>(33n-s)))&mask;
function prior(w,j){let one=w,two=0n,three=0n;for(const h of sh[j]){const x=rot(w,h);three|=two&x;two|=one&x;one|=x;}const b=B[j];if(three||((two&~b)|(b&~one)))return -1n;return rot((~one&~b&mask)|(b&~two),aa[j]);}
let checked=0,pref=0,found=null;const walk=(i,l,w)=>{if(found)return;if(!l){checked++;let q=w,P=[w];for(let z=0;z<k;z++){q=prior(q,(k-z)%k);if(q<0n)return;P.push(q);if(!z)pref++;}if(q===w)found=P.slice(0,-1).map(String);return;}for(let a=i;a<=n-l;a++)walk(a+1,l-1,w|(1n<<BigInt(a)));};walk(0,7,0n);return {S,checked,pref,found};
}
console.log(searchWeighted());
```
