# March 6 S18d: the order-eight blue height maximum is not blue-self

[Historical T094](https://github.com/eliottcassidy2000/math/blob/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e/00-navigation/TANGENTS.md) extrapolates from order four and six that a blue-self class attains the global maximum at even orders. At order eight the weaker pool of all grid-symmetric tilings already refutes this: its highest count is 661, but no flip-pair of that height is intraclass.

Fix 0→1→…→7. Pair the 21 nonpath arcs (i,j), i<j, by (i,j)↦(7−j,7−i), leaving 12 orbits. Order the orbits by their first lexicographic pair and use bit 1 for forward directions. Across all 4096 symmetric masks, the maximum H is 661 (68 masks attain it). Only masks 1586 and 2509 attain 661 **on both** sheets: their masks are complementary. However their outgoing rows are respectively

    202,196,25,50,163,71,156,44
    54,60,232,209,100,200,131,19

and there is no isomorphism. Thus even without relying on an external global-maximality census, a literal 661 board beats every blue-self class of order eight. This does not exclude a self-converse maximizer, since reversal and intraclass tile complement are different operations. The first-stage score read (H on both sheets) leaves exactly one false candidate pair; named directions reject it.

Exact replay:
```javascript
const n=8, O=[], used=new Set();
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
 if(used.has(8*i+j))continue;
 const p=[7-j,7-i], v=[[i,j]];
 if(p[0]!==i||p[1]!==j)v.push(p);
 v.forEach(([a,b])=>used.add(8*a+b));O.push(v);
}
function board(code){
 const a=Array.from({length:n},(_,i)=>i<n-1?1<<(i+1):0);
 O.forEach((v,k)=>{for(const [i,j] of v)
  if(code>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
 return a;
}
function H(a){
 const d=Array.from({length:256},()=>Array(n).fill(0));
 for(let s=1;s<256;s++)for(let i=0;i<n;i++)if(s>>i&1){
  const t=s^(1<<i);
  d[s][i]=t?d[t].reduce((z,v,j)=>z+v*(a[j]>>i&1),0):1;
 }
 return d[255].reduce((a,b)=>a+b);
}
const h=Array.from({length:4096},(_,i)=>H(board(i)));
const max=Math.max(...h), both=h.flatMap((v,i)=>v===max&&h[4095-i]===max?[i]:[]);
function iso(a,b,p=[],left=[0,1,2,3,4,5,6,7]){
 if(!left.length)return true;
 return left.some(i=>p.every((j,k)=>(a[k]>>p.length&1)===(b[j]>>i&1))
 &&iso(a,b,[...p,i],left.filter(j=>j!==i)));
}
console.log(max,h.filter(v=>v===max).length,both,iso(board(1586),board(2509)));
```

This is a finite result at order eight, not a general classification of the best blue-self counts at all even orders.
