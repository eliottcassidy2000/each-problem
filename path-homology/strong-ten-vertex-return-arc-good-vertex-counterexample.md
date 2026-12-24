# One return arc gives a strongly connected ten-vertex H3 deletion counterexample

Start with [the ordinal join of two regular five-vertex tournaments](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6). Number the first copy 0..4 and the second 5..9, each cyclic with steps +1,+2. Reverse just the arc 0→5 to 5→0. This is strongly connected since both copies are strong and there are arcs in both directions between them. All 25 choices of the return arc are equivalent by independent rotations of the copies.

**Exact rational result:** the new board has H3(Q)=Q, and each of its ten induced deletion maps on H3 has image dimension exactly one (hence each is onto). The same is certified separately over F2,F3,F5,F7,F101. No integral isomorphism, torsion classification, or minimality claim is made.

## Rank identity, including the actual maps

Let D_d be the regular boundary on the span A_d of all allowed paths of length d in edges (nonconsecutive repetitions allowed). Partition its target rows by whether the shortened word is allowed, writing F_d for the forbidden rows. A regular face with consecutive repeats is zero. Then Ω_d=ker F_d, dim Z3=dim A3−rank D3, and dim B3=rank D4−rank F4, since projecting im D4 onto forbidden rows has image im F4 and kernel D4(ker F4). This gives (dim A3, rank D3, rank D4, rank F4)=(448,299,1112,964) over Q, hence β3=1.

For deletion of v, let C_v be D4 with only forbidden rows and allowed rows that contain v. Then dim(B3∩A3(T−v))=rank D4−rank C_v, by the same projection argument. This intersection lies inside the cycle space of the card (a differential on words avoiding v agrees literally with the ambient differential), so the rank of the induced map is dim Z3(card)−rank D4+rank C_v. The exact rational card cycle dimensions in vertex order are 71,78,78,77,83,71,83,77,78,78, while the cut ranks are 1042,1035,1035,1036,1030,1042,1030,1036,1035,1035. Every result is one. This is an inclusion calculation, not an inference from equal Betti numbers.

Historical roots: March S45 forbidden shortcut fibers, S46 good-vertex premise, and S47 inclusion. S110c's independent run cancellation tells why one should track the differential rather than just an Euler characteristic. Hadamard's clocked Hankel minor is a parallel rank certificate; it is not used as a black box for any deletion map.

## Exact replay (JavaScript)

```js
const R=(A,p=101)=>{const n=A.length,word=(w)=>w.reduce((a,b)=>a*n+b,0);function rd(d){let X=new Map,Y=new Map,F=new Map,fa=(M,z)=>{if(!M.has(z))M.set(z,M.size);return M.get(z)},cols=[];function go(w){if(w.length<d+1){for(let j=0;j<n;j++)if(!w.length||A[w.at(-1)]>>j&1)go([...w,j]);return}let C=[];for(let i=0;i<w.length;i++){let v=w.filter((_,j)=>i!==j);if(v.some((x,j)=>j&&x===v[j-1]))continue;const a=v.some((x,j)=>j&&!(A[v[j-1]]>>x&1)),b=word(v);C.push([2*b+(a?0:1),i%2?-1:1]);}cols.push(C);}
go([]);function rank(flag,keep=null){const B=new Map;const abs=x=>x<0n?-x:x;const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);let max=0n;for(let c of cols){let x=new Map;const add=(i,v)=>{let y=(x.get(i)||0n)+v;if(y)x.set(i,y);else x.delete(i)};for(let [i,v] of c)if((!flag||i%2===0)&&(!keep||keep(i)))add(i,BigInt(v));
while(x.size){let i=Math.min(...x.keys()),v=x.get(i);if(!B.has(i)){B.set(i,x);max=abs(v)>max?abs(v):max;break}let row=B.get(i),w=row.get(i),g=gcd(w,v);for(let [j,b] of x)x.set(j,b*(w/g));for(let [j,b] of row)add(j,-v/g*b);let h=0n;for(let b of x.values()){h=gcd(h,b);if(h===1n)break;}if(h>1n)for(let [j,b] of x)x.set(j,b/h);}}
return B.size}
return {cols:cols.length,full:rank(false),cut:v=>rank(false,i=>{if(i%2===0)return true;let q=(i-1)/2;for(let k=0;k<d;k++,q=Math.floor(q/n))if(q%n===v)return true;return false;})};}return [rd(3),rd(4)];};
const A=[966,1004,1016,1009,995,193,384,768,544,96];
const f=R(A);
console.log(f[0].cols,f[0].full,f[1].full,f[1].cut(-1));
for(let v=0;v<A.length;v++){
 const ids=[...A.keys()].filter(i=>i!==v);
 const c=R(ids.map(i=>ids.reduce((a,j,k)=>a|((A[i]>>j&1)<<k),0)));
 const cycles=c[0].cols-c[0].full, cut=f[1].cut(v);
 console.log(v,cycles,cut,cycles-f[1].full+cut);
}
```

The elimination uses only integral row values, gcd scaling and rationally invertible nonzero pivot operations (represented as BigInts), so no floating-point rank tolerance is used.
