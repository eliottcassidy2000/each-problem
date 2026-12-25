# Cap seven opens an asymmetric bilateral-budget seam, but not width 32

This answers the cap-seven test at the end of [the cap-six bilateral budget-five census](https://github.com/eliottcassidy2000/each-problem/commit/fe5f41d76fe88029a9be27310f1b2564dc0e1011). The model has initial half-gaps in \(1,\ldots,7\), a first-difference row \((a,w,b)\) with two terminal heights \(a,b\ge2\), a binary interior \(w\) of length \(2^k\) with both endpoint bits 1, both bilateral budgets at most 5, and an orange final apex (height at least two). Count literal words with both orientations if distinct, not placements or equivalence classes.

| Interior length | Admissible orange words | With a five-budget side | Distinct binary interiors |
|---:|---:|---:|---:|
| 2 | 40 | 0 | 1 |
| 4 | 102 | 0 | 3 |
| 8 | 174 | 18 | 9 |
| 16 | 78 | 0 | 1 |
| 32 | 0 | 0 | 0 |

At width 8 a surviving asymmetric shape is \(\texttt{72123343327}\): its binary interior is \(\texttt{11101101}\), its left/right budgets are \((5,3)\), both boundary jumps have height 5, and its apex is 2. This is an admissible offset set at every prime, not a verified consecutive-prime occurrence. At width 16 all 78 survivors again have **all-one** interiors; their apex counts are 52 at height 2 and 26 at height 3. Width 32 differs from the cap-six situation: the binary wheel alone now has a longest path of 33 gaps, so one must actually test this width. The budget-five census rejects it. Width at least 64 is excluded by the same 33-gap cap.

## Reproducible finite method

Right-history words have odd support size at most 5 and contain the empty mask. For each such support \(G\), apply subset zeta for the interior and upper zeta for the other history. Generate the literal half-gap lifts using the first and last nonbinary jumps, and reject any partial sum set that already fills an odd prime. Test all odd primes \(\le N+4\), the marked offset count; larger primes cannot be filled. The apex test uses the [two-boundary formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798241974538119): at each boundary a one applies \(h\mapsto|h-1|\). Both budgets cannot equal 5 in an orange case because \(a,b\le6\). The same routine returns the prior cap-six counts 20,46,42,8,0.

```js
const P=[3,5,7,11,13,17,19,23,29,31], f=(h,j)=>j<=h?h-j:(j-h)%2;
function bank(k,cap){
 const N=1<<k,ps=P.filter(p=>p<=N+4),full=ps.map(p=>2**p-1),out=[];
 function add(B,x){
   const C=B.map((b,i)=>b|(1<<(x%ps[i])));
   return C.some((c,i)=>c===full[i])?null:C;
 }
 const G=[0];
 function words(start,left){
   if(left){ for(let j=start;j<=N-left;j++){G.push(j); words(j+1,left-1); G.pop()} return; }
   const R=G.length,W=[];
   let L=0;
   for(let u=0;u<N;u++){
     let a=0,b=0;
     for(const g of G){a^=+( (u&g)===g ); b^=+( (u&g)===u );}
     W.push(a); L+=b;
   }
   if(L>5||L===5&&R===5)return;
   let path=[];
   function go(i,h,s,B,a){
     if(i===N){
       for(let j=1;j<=cap;j++)if(Math.abs(j-h)>=2&&
          Math.abs(f(a,L)-f(Math.abs(j-h),R))>=2&&add(B,s+j))
         out.push([[...path,j].join(""),W.join(""),L,R]);
       return;
     }
     for(const j of W[i]?[h-1,h+1]:[h])if(j>=1&&j<=cap){
       const C=add(B,s+j);if(!C)continue;
       path.push(j);go(i+1,j,s+j,C,a);path.pop();
     }
   }
   for(let x=1;x<=cap;x++)for(let y=1;y<=cap;y++)if(Math.abs(x-y)>=2){
     const B=add(add(ps.map(()=>1),x),x+y);
     if(B){path=[x,y];go(0,y,x+y,B,Math.abs(x-y));}
   }
 }
 for(const j of [0,2,4])words(1,j);
 return out;
}
```

For the independent long-width bound, vertices in the mod-15015 graph are \((r,h)\) with \(1\le h\le7\) and both \(r-h,r\) units. Send such a vertex to \((r+j,j)\) for each \(j\in[h-1,h+1]\cap[1,7]\) for which \(r+j\) is a unit. Kahn's topological recursion removes all 14,157 states, and the maximum initialized-at-one path length is 33. A binary interior of length \(N\) needs \(N+1\) successive gaps on that graph.

Archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [killer offsets](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d), and [paired physical blocks](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8). The [budget-five symbolic bank](https://github.com/eliottcassidy2000/each-problem/commit/a86856356b231f750e25e811f49d97f9bbba3b7a) matters at width eight but fails to create an orange long strip here. Apex size is not first-left-contact time; this proof addresses neither unrestricted Gilbreath nor prime-packet existence.
