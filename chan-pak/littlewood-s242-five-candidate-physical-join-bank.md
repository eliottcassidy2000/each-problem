# S242: five-candidate exact reader for the physical join bank

Archive [S242](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md), specifically [THM-5108](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5108-five-prime-physical-descent-and-exact-join-bank-cost.md). Chronological pass 142, 2026-12-24 UTC. We retain all ten verified physical tournament suppliers, not just numerical factors. The archived four-dimensional search and eventual sufficient threshold can both be compressed.

## Theorem

Write N=3^a 5^b 31^d 41^e 7^c. The fixed-bank minimum order is the base cost 3a+4b+7d+6e plus f. Put A=floor(a/2), B=b+d, W=e, L=A+B, Y=min(c,L), and g(y)=2y+max(0,y-A). Define F as in THM-5108: F(r)=∞ if r<0 or r=1, and otherwise F(3q)=11q, F(3q+2)=11q+8, F(3q+1)=11q+5 (q>=1).

The exact answer f is the minimum of **at most five** candidates:

* g(y)+F(c-y), for y=Y,Y-1,Y-2 with y>=0;
* g(L)+4k+F(c-L-k), for k=1,2 with k<=W and L+k<=c.

The calculation also reconstructs an actual optimal list of blocks. There is no dependence on a loop of length a,b,d,e,c.

Proof. Each 63 carry costs 2 beyond its displaced ordinary prime blocks; each 35 or 217 carry costs 3; each 287 carry costs 4. They consume one seven factor apiece. At a fixed number y of cheap carries choose as many 63 as possible; the cheapest extra cost is g(y), and the capacities of 35 and 217 can be pooled since both cost 3. If any expensive carry is used while a cheap one is unused, exchange it for that cheap carry, lowering cost while keeping the residual unchanged. Therefore if k>0, y=L.

Three expensive carries can always be replaced by one additional 343: remove three cost-4 carries and append a cost-11 block, strictly improving order and preserving N. Thus k<=2. In the remaining k=0 case, if y<=Y-3, let r=c-y>=3. At r=4 add two cheap carries (cost at most 6, saving F(4)-F(2)=8); at r=3 or r>=5 add three cheap carries (cost at most 9, saving 11). All these replacements are admissible, contradicting optimality. Infeasible candidates have infinite cost. This proves the reader, including the excluded 7 and 21. For actual witnesses, allocate y cheap carries using min(y,A) of 63 and then the 35/217 capacities, allocate k of 287, and realize the residual r by the archived optimal 49/343 combination. All intermediate products are physical ordinal sums.

## Exact phase and improved cutoff

For t=c-L>=2, using all cheap carries is optimal among k=0 because F(r+1)-F(r)>=3 for every r>=2, and removing a cheap carry saves at most 3. Comparing k=1,2 gives

    f = g(L) + F(t) - [W>=1 and t≡1 mod 3],    t>=2.

Indeed k=1 saves one precisely at t≡1 (where t>=4); costs more at t≡0 or 2 (for t=2 the residual 1 is illegal); k=2 ties at t≡2 and never beats the k=0 candidate otherwise. The phase law implies C(c+3)=C(c)+11 already at c>=L+2, **independent of the number of 41 factors**, whereas the old sufficient bound was L+W+2. The universal offset 2 is sharp: A=1,B=W=0, c=2 yields f=8; c=5 yields f=18, not 19. These are finite feasible counts (e.g. a=2). This is a fixed-bank optimality statement, not the minimum over all tournaments.

## Exact replay (JavaScript)

```js
const F=r=>r<0||r===1?Infinity:r%3===0?11*r/3:
 r%3===2?11*Math.floor(r/3)+8:11*Math.floor(r/3)+5;
const brute=(a,b,w,c)=>{
 let m=Infinity;
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=w;k++)
   m=Math.min(m,2*i+3*j+4*k+F(c-i-j-k));
 return m;
};
const fast=(a,b,w,c)=>{
 let L=a+b,Y=Math.min(c,L),g=y=>2*y+Math.max(0,y-a),m=Infinity;
 for(let y=Math.max(0,Y-2);y<=Y;y++)m=Math.min(m,g(y)+F(c-y));
 if(L<=c)for(let k=1;k<=Math.min(2,w,c-L);k++)
   m=Math.min(m,g(L)+4*k+F(c-L-k));
 return m;
};
let checks=0,period=0;
for(let a=0;a<=12;a++)for(let b=0;b<=12;b++)for(let w=0;w<=8;w++)
 for(let c=0;c<=a+b+15;c++){
  if(brute(a,b,w,c)!==fast(a,b,w,c))throw Error("bank");
  ++checks;
  if(c>=a+b+2){
   if(fast(a,b,w,c+3)!==fast(a,b,w,c)+11)throw Error("period");
   const t=c-a-b;
   if(fast(a,b,w,c)!==2*a+3*b+F(t)-Number(w>=1&&t%3===1))throw Error("phase");
   ++period;
  }
 }
console.log(checks,period); // 42588, 21294
```

## Cross-structure roots

S242's denominator 12 is a minimal local admissibility mark, not a descent bound; elliptic halving stops after one certified step. S238's canonical Zeckendorf word reader uses finite terminal carries and a genuine phase correction (our previous [pass 138](https://github.com/eliottcassidy2000/each-problem/commit/b45aca585e10ff4522b2fdab368be76782a89290)); S241's signed repunit bank replaces an expensive atom by an actual cheaper disjoint-prime supplier ([pass 141](https://github.com/eliottcassidy2000/each-problem/commit/769bfc28058e871e941491bb046b5706ad450cef)). Here the same three ingredients produce a five-candidate physical exact reader. Riemann's S164 diagonal finite receiver ([proof](https://github.com/eliottcassidy2000/each-problem/commit/dfbdf0e87c006ad234bb2ba5ee78c94611aa8d56)) gives another precise distinction: a small sufficient state must be a proved invariant, not an observed truncation. Our bank compresses via cost-improving rewrites, not by dropping graph feasibility.

Open: new suppliers for arbitrary prime p and 7p; arbitrary strong targets and unrestricted Chan–Pak still open. No relation between elliptic ranks and Hamilton path counts is asserted.
