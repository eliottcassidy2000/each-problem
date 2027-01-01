# Transfer 1046: exact prime-power multiplier-stabilizer transition, and the module tax

Chronological source opus:2026-10-14:S33: [audited close-out](https://github.com/eliottcassidy2000/math/commit/83bac831b138c007bca47154d80fb9e314093145), [THM-4644](https://github.com/eliottcassidy2000/math/blob/83bac831b138c007bca47154d80fb9e314093145/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md), [actual number-tournament bridge](https://github.com/eliottcassidy2000/math/blob/83bac831b138c007bca47154d80fb9e314093145/05-knowledge/results/number_tournament_bridges_20261014.md). At prime order the source invokes Burnside/Alspach to identify the full automorphism group. At composite prime powers the normalizer need not be the full group; all stabilizers below are MULTIPLIER stabilizers unless otherwise specified.

Let p be odd prime, n=p^k. A circulant tournament is the choice of one sign on each antipodal difference pair. The cyclic unit group contains exactly one subgroup H_h of each order h dividing phi(n); h must be odd for H_h to stabilize a tournament.

## Every stabilizer size and every restriction transition

On the difference layer of exact additive order p^j, H_h acts with orbit size h_j=h/gcd(h,p^(k-j)). This is the size of its reduction into the units at p^j. Negation fixes no orbit, since the image has odd order. Hence the number of H_h-invariant labeled connection sets is
```
F_k(h)=2^(1/2 sum_(j=1)^k phi(p^j)/h_j).
```
The number with exact multiplier stabilizer H_h is sum_{h|g|phi(n),g odd} mobius(g/h) F_k(g), by ordinary divisor-lattice inversion. This is an exact count of connection sets, not an isomorphism census under possibly nonaffine automorphisms.

For the transition, fix an arbitrary marked lower board on Z/p^k with multiplier stabilizer order s. Embed it as the subgroup pZ/p^(k+1). Among extensions on Z/p^(k+1), the number with multiplier subgroup H_h is
```
G_k(s,h)= { 2^(phi(p^(k+1))/(2h)), if h/gcd(h,p) divides s;
             0, otherwise. }
```
Indeed the restriction of H_h to pZ has order h/gcd(h,p). The lower board must permit it; once that holds, the only fresh differences are units, on which H_h acts freely. Their antipodal orbit-pair choices are completely independent. By Möbius inversion the number of extensions with EXACT stabilizer h is sum of mobius(g/h) G_k(s,g) over odd multiples g. Thus under uniform extension the exact stabilizer size is a Markov register on the tower, conditioned on ANY specific lower board, not just on an averaged bank.

In particular the prime-to-p stabilizer can only shrink on restriction extension, and the p-part grows by at most p. To lift the entire lower symmetry with odd order s, its least possible subgroup order upstairs is s if p does not divide s and ps otherwise. When p divides s the extra p factor is forced, not independently selectable.

For g=2^(d/d'), d=ord_p(2), d' odd part, w=v_p(2^d-1), the order on p^j is d' p^max(j-w,0) by LTE. Thus the exact source orbit exponent at every level is
```
E_k = (p-1)/(2d') * [ (p^min(k,w)-1)/(p-1) + max(k-w,0)*p^(w-1) ].
```
This recovers the source's first Wieferich jump, and after the plateau the exponent increases linearly with step (p-1)p^(w-1)/(2d'), whereas the raw unit-orbit count stays constant.

## Kernel-lock is not module coherence

At n=p^(k+1), k>=1, the order-p kernel K=ker(U_(k+1)->U_k) stabilizes precisely when unit signs are constant on the p-lifts of each unit difference mod p^k. It acts trivially on nonunit differences. Consequently the total number of K-invariant boards is
```
2^((p^k-1+phi(p^k))/2).
```
A stronger condition is that every coset modulo p^k is a module: each vertex outside it sees its p vertices uniformly. This is exactly lexicographic coherence of ALL nonzero coarse difference classes, not just units, and the interiors are all one common p-site circulant board. Therefore the number of module-coherent boards is
```
2^((p^k-1+p-1)/2).
```
Every such board is K-invariant. The precise fraction of K-invariant boards with coherent modules is 2^(-(phi(p^k)-(p-1))/2). At k=1 they coincide; at k=2,p=3 only 32 of the 128 locked connection sets are coherent, i.e. 1/4. The distinction becomes exponentially stronger.

This condition detects a literal nonaffine automorphism, not only an abstract multiplier: cyclically translate the p vertices of ONE named fiber, fixing everything outside it. Coherence makes this an automorphism. Conversely if this permutation is an automorphism, each outside vertex sees that fiber uniformly, and global translations imply the same for every fiber. So the displayed count is also the exact number of boards admitting the named localized p-rotation. It does not classify all possible nonaffine automorphisms.

## Exact replay

```js
let checks=0,rows=[];
for(let [p,k] of [[3,2],[3,3],[5,2],[7,1],[11,1],[13,1],[17,1],[19,1]]){
 let n=p**k,m=p**(k-1),phi=n-n/p,ng=(n-1)/2,hs=[];
 for(let h=1;h<=phi;h+=2)if(phi%h===0)hs.push(h);
 let factors=[];for(let a=1;a<n;a++)if(a%p)factors.push(a);
 let all=new Map(),low=new Map(),coh=0,lock=0;
 let bit=(mask,d)=>d<=ng?(mask>>(d-1))&1:1-((mask>>(n-d-1))&1);
 for(let mask=0;mask<2**ng;mask++){
  let stab=0;
  for(let a of factors){
   let ok=true;for(let d=1;d<=ng;d++)
    if(bit(mask,d)!==bit(mask,a*d%n)){ok=false;break}
   if(ok)stab++;
  }
  let lo=0;
  if(k>1)for(let d=1;d<=(m-1)/2;d++)lo|=bit(mask,p*d)<<(d-1);
  let h0=1;
  if(k>1){h0=0;for(let a=1;a<m;a++)if(a%p){
   let ok=true;for(let d=1;d<=(m-1)/2;d++){
    let b=a*d%m;if(bit(mask,p*d)!==bit(mask,p*b)){ok=false;break}
   }if(ok)h0++;
  }}
  let key=lo+","+stab;all.set(key,(all.get(key)||0)+1);low.set(lo,h0);checks++;
  if(k>1&&stab%p===0){
   lock++;let good=true;
   for(let d=1;d<n;d++)if(d%m&&bit(mask,d)!==bit(mask,(d+m)%n)){
    good=false;break
   }if(good)coh++;
  }
 }
 for(let [lo,h0]of low)for(let h of hs){
  let c=0;for(let g of hs)if(g%h===0)c+=all.get(lo+","+g)||0;
  let pred=k===1||h0%(h/(h%p===0?p:1))===0?2**(phi/(2*h)):0;
  if(c!==pred)throw [p,k,lo,h,c,pred];checks++;
 }
 if(k>1&&(coh!==2**((m+p-2)/2)||lock!==2**(((m-1)+(m-m/p))/2)))throw 'coh';
 let counts=hs.map(h=>Array.from(low.keys()).reduce((s,lo)=>s+(all.get(lo+","+h)||0),0));
 rows.push({p,k,hs,counts,low:low.size,coh,lock});
}
console.log(checks,rows); // 13246
```

For n=27 the multiplier orders (1,3,9) occur (8064,120,8) times. For n=25 orders (1,5) occur (4080,16) times; module coherence equals lock. For p=19 the prime orders (1,3,9) occur (504,6,2) times.

Three archive lenses: [Fibonacci/Vitali periodic mode correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [separate Mersenne/Lucas clock ladders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). The peer's exact [prime steering register](https://github.com/eliottcassidy2000/each-problem/commit/af522d15f07bc5e40506d0dee4635f03a17f6197) is an analogous need for a marked state to control possible extensions; neither stabilizer counts nor modular reachability imply prime Hamilton counts. The S33 Paley Hamilton congruence and opposite-parity amicable problem remain open here.
