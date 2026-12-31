# S391: odd payload changes the sharp lower-gate budget

Source: [S391 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n16-dyadic-endpoint-formalization-s391.md), [THM-367](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-367-lrc-n16-dyadic-endpoint-count.md). The archived formula counts pure dyadic owner endpoints and explicitly leaves an odd-payload CRT constraint unresolved. [S390](https://github.com/eliottcassidy2000/each-problem/commit/84b799eed7470a62a9255d6fc08d5d827a41c29e) proved the exact nine-lower-gate law at n=16 for all pure dyadic owners at least 16.

## 1. Exact CRT mark, for every threshold and owner

At threshold 1/N, owner u, protector p, set g=gcd(p,u), h=u/g, q=p/g. The plus endpoint t_m=(Nm+1)/(Nu) is protected precisely when
[
 m\bmod h\in S_p=\{q^{-1}(z-q)/N\bmod h: z\in\mathbb Z,\ |z|<h,\ z\equiv q\pmod N\}.
]
The notation means first divide the integer z-q by N, then multiply by the inverse of q mod h; if h=1 this is the unique class mod 1. Indeed the protected residue equation reduces to q(Nm+1)=z mod Nh, with |z|<h. Since q is invertible mod h and the z-window is shorter than Nh for N>=2, its eligible z give distinct m residues. Therefore the number of plus marks protected is g times the number of eligible z (twice this for both signs). This generalizes THM-367 without needing the owner to be dyadic.

For two protectors with periods h1,h2, overlap is exactly
[
 \frac{u}{\operatorname{lcm}(h_1,h_2)}\#\{(s,t)\in S_1\times S_2:s\equiv t\pmod{\gcd(h_1,h_2)}\}.
]
Likewise any finite collection intersects according to simultaneous generalized CRT. This is the actual named capacity register; one cannot replace it by the marginal counts. Reflection transfers a complete plus bank to the minus bank.

## 2. The nine-budget fails for an odd payload

At N=16 and u=48, the exact minimum lower-protector cover is **seven**, not nine. One explicit bank is {2,10,11,13,14,16,24}. Every plus endpoint is covered by a direct integer replay. If u is replaced by any positive multiple wu, use the scaled protectors wp: the endpoint condition after dividing by w depends only on m mod u. Thus every owner divisible by 48 has a lower cover of size seven. In particular this disproves any attempted nine-protector lower bound for all owners divisible by 16.

Exact minimum seven is independently certified for u=18,48,96,144,192,240. For u=18 the bank {1,5,6,7,9,11,13} works; the other five are multiples of 48 and use the scaled bank. We do not claim that the optimum is seven at every multiple of 48, or that every possible owner has this budget. This is a local endpoint cover, not a counterexample or proof of the global runner conjecture.

## 3. Exhaustive certificate for the lower bound

No set of at most six lower masks covers the u plus classes in any of the six specified cases. Each branch chooses a currently uncovered plus label and tries every allowed protector containing it. Remove a mask if it is contained in another (keeping one representative of equal masks): any cover can exchange a dominated mask for its dominator without increasing its size. Cache uncovered states with the largest remaining budget already proved impossible. As an additional safe prune, sum the largest remaining individual uncovered contributions; if smaller than the number of uncovered marks no cover can succeed. The literal integer script terminates without a search cap; these are exact finite lower bounds. Observed branch counts: 3,5,164,5391,16974,98505 respectively.

```js
function solve(N,u,limit=6){
 const all=(1n<<BigInt(u))-1n,M=[];
 for(let p=1;p<u;p++){let m=0n;
  for(let j=0;j<u;j++){let x=p*(N*j+1)%(N*u);if(Math.min(x,N*u-x)<u)m|=1n<<BigInt(j)}
  M.push([p,m]);
 }
 let A=M.filter(([p,x],i)=>!M.some(([q,y],j)=>j!==i&&(x&y)===x&&(x!==y||q<p)));
 let by=Array.from({length:u},(_,i)=>A.filter(x=>x[1]>>BigInt(i)&1n));
 const pc=x=>{let n=0;while(x){x&=x-1n;n++}return n};
 let seen=new Map,steps=0;
 function dfs(st,left){
  steps++;if(st===all)return [];if(!left||seen.get(st)>=left)return null;seen.set(st,left);
  let c=null,un=all^st,top=[];
  for(let[p,m]of A){let k=pc(m&un);if(top.length<left||k>top[top.length-1]){
   top.push(k);top.sort((a,b)=>b-a);top.length=Math.min(top.length,left)
  }}
  if(top.reduce((a,b)=>a+b,0)<pc(un))return null;
  for(let i=0;i<u;i++)if(un>>BigInt(i)&1n){let t=by[i];if(!c||t.length<c.length)c=t}
  for(let[p,m]of c){let r=dfs(st|m,left-1);if(r)return[p,...r]}
  return null
 }
 return {result:dfs(0n,limit),steps}
}
for(let u of [18,48,96,144,192,240]){
 let W=u===18?[1,5,6,7,9,11,13]:[2,10,11,13,14,16,24].map(p=>p*u/48);
 for(let m=0;m<u;m++)if(!W.some(p=>{let x=p*(16*m+1)%(16*u);return Math.min(x,16*u-x)<u}))throw Error("upper");
 let r=solve(16,u);if(r.result!==null)throw Error("six-cover");
 console.log(u,r.steps)
}
```

Archive lenses: [S387 minimum-denominator coset budget](https://github.com/eliottcassidy2000/each-problem/commit/8173fcb999656c45bf6d30d36f5d3572cd4e6946) is pure dyadic; [S384 marked CRT components](https://github.com/eliottcassidy2000/each-problem/commit/85d1124aed27180bdb32c8826498a89d9457b4ae) supplies the joint compatibility viewpoint; [S390 common-row incidence penalty](https://github.com/eliottcassidy2000/each-problem/commit/84b799eed7470a62a9255d6fc08d5d827a41c29e) proves nine in its exact scope. The global debt-flow conjecture needs a dependence on the odd payload, not just the dyadic owner exponent. No unrestricted n=16 claim.
