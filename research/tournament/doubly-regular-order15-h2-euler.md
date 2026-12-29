# Order 15 completes the doubly regular comparison

The [uniform cutoff of order 19](https://github.com/eliottcassidy2000/each-problem/commit/22be6c79e91ed635ee599170e9c2119488c1aeb3) and [small Paley cases](https://github.com/eliottcassidy2000/each-problem/commit/b3cd2292584dd7967231d9f4e94b88fc0b920085) leave order 15. Using the two representatives in [McKay's complete order-15 data](https://users.cecs.anu.edu.au/~bdm/data/drtourn15.txt) (the [order-16 skew Hadamard classification](https://www.sciencedirect.com/science/chapter/bookseries/abs/pii/S0304020808734893) also gives exactly two), an exact replay gives **H₂=0 integrally in both order-15 boards**, in both conventions and every characteristic. Thus the natural distinct-to-regular comparison on H₂ is an isomorphism in **every doubly regular tournament**, without claiming vanishing in every order.

In each order-15 representative the distinct 2-path count is 735; the full raw ∂₂ rank is 196; the full raw ∂₃ rank is 1799; the forbidden ∂₃ rank is 1260. Every rank is obtained solely through unit pivots with zero residual; max intermediate magnitudes were 2,3,0 (the last tracks updates, not initial entries). The full ∂₃ image is saturated in the free face lattice. Its intersection with allowed 2-chains is exactly ∂Ω₃, hence saturated there and in the cycle lattice. Both cycle and boundary rank are 539, so H₂=0 integrally; the unit computations give the same equality over any field. Allowing repeated vertices does not add 2-chains in a tournament and can only add 3-boundaries, so the regular group also vanishes.

A two-sided witness search does **not** suffice by itself: on each representative there are 1,134 induced contact hexagons across the named roots. Exactly 63 fail both one-sided substitute tests (nine at each of seven roots). All of those also fail the particular common-receiver fourth-inshore-site construction. This is a limitation of that certificate, not an obstruction to an actual distinct filling. The unit proof covers precisely such relations, without relying on a field estimate.

## Standalone arithmetic replay

```js
const words=["111111100000001110001111000100111010011101101011101010011101000100111010010111110100010110001011001010101","111111100000001110001111000100111010011110100111100110101101001000111001010111110100100110101011001010101"];
function run(word,p,bad){
 const n=15;const E=Array.from({length:n},()=>Array(n).fill(false));let k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=word[k++]==="1";E[j][i]=!E[i][j];}
 const C=[],R=new Map(),w=[];
 function rec(){if(w.length===p+1){const col=new Map(),id=C.length;for(let j=0;j<w.length;j++){const f=w.filter((_,i)=>i!==j);if(bad&&f.slice(1).every((t,i)=>E[f[i]][t]))continue;const key=f.reduce((x,y)=>x*n+y,0);col.set(key,j%2?-1:1);if(!R.has(key))R.set(key,new Set());R.get(key).add(id);}C.push(col);return;}
 for(let i=0;i<n;i++)if(!w.includes(i)&&(!w.length||E[w.at(-1)][i])){w.push(i);rec();w.pop();}}
 rec();let rank=0,max=0;
 while(R.size){let cost=Infinity,ri=-1,cj=-1;
 for(const [i,S]of R){if(S.size-1>cost)continue;for(const j of S){const cc=(S.size-1)*(C[j].size-1);if(cc<cost&&Math.abs(C[j].get(i))===1){ri=i;cj=j;cost=cc;}}if(!cost)break;}
 if(cj<0)return {paths:C.length,rank,remainder:R.size,max};
 const v=C[cj],s=v.get(ri),ids=[...R.get(ri)];
 for(const i of v.keys()){const S=R.get(i);S.delete(cj);if(!S.size)R.delete(i);}
 for(const j of ids)if(j!==cj){const u=C[j],mult=s*u.get(ri);for(const [i,y]of v){const z=(u.get(i)||0)-mult*y;if(!Number.isSafeInteger(z)||!Number.isSafeInteger(mult*y))throw Error("overflow");max=Math.max(max,Math.abs(z));if(z){u.set(i,z);if(!R.has(i))R.set(i,new Set());R.get(i).add(j);}else{u.delete(i);const S=R.get(i);S.delete(j);if(!S.size)R.delete(i);}}}
 C[cj].clear();rank++;
 }
 return {paths:C.length,rank,remainder:0,max};
}
function verify(rows){
 const output=[];
 for(const word of rows){
  const n=15,V=[...Array(n).keys()]; let k=0;
  const E=V.map(()=>V.map(()=>false));
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=word[k++]==="1";E[j][i]=!E[i][j];}
  if(k!==word.length||V.some(i=>V.filter(j=>E[i][j]).length!==7||V.some(j=>i!==j&&V.filter(x=>E[i][x]&&E[j][x]).length!==3)))throw Error("not DRT");
  let c6=0,hit=0,miss=0,per=[],repair=0;
  for(const v of V){const B=V.filter(b=>E[b][v]),A=V.filter(a=>E[v][a]);let vc=0,vm=0;
   for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let l=j+1;l<7;l++){
    const b=[B[i],B[j],B[l]], ns=[[0,1],[1,2],[2,0]].map(([s,t])=>A.filter(a=>E[a][b[s]]&&E[a][b[t]]&&!E[a][b[3-s-t]]));
    for(const x of ns[0])for(const y of ns[1])for(const z of ns[2]){
     c6++;vc++; const a=[x,y,z];if(V.some(w=>w!==v&&(b.every(i=>E[i][w])||a.every(i=>E[w][i]))))hit++;else{miss++;vm++;if(B.some(t=>!b.includes(t)&&[[b[0],b[1]],[b[1],b[2]],[b[2],b[0]]].every(pair=>V.some(w=>w!==v&&[...pair,t].every(s=>E[s][w])))))repair++;}
    }
   }per.push([vc,vm]);
  }
  output.push({c6,hit,miss,repair,per});
 }return output;}
const counts=verify(words);
for(const x of counts){if(x.c6!==1134||x.miss!==63||x.repair!==0)throw Error("witness tally");}
for(const word of words) {
 const a=run(word,2,false),b=run(word,3,false),f=run(word,3,true);
 if(a.paths!==735||a.rank!==196||b.rank!==1799||f.rank!==1260||a.remainder||b.remainder||f.remainder)throw Error("matrix ledger");
 console.log(a,b,f);
}
```

The sparse pivot cost is the product of the off-pivot row and column degrees, used only to select a unit, not to approximate rank. Each operation is an exact integer column operation, with safe-integer checks. The inputs are 105 adjacency bits in the catalogue's upper-triangle order. The witness verifier also checks doubly regularity directly.

Three archive connections: [the exact bad-prime Paley module](https://github.com/eliottcassidy2000/each-problem/commit/43ec4efaac61d183f4be574fafdfece071037b71) motivates checking units rather than just F2 rank; [the six-site signed fills](https://github.com/eliottcassidy2000/each-problem/commit/1df55cf86f28f46978b7eb42a67a67c0b1796e8f) distinguish transitive certificates from actual completions; [the seven-site legal cone obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0f5bca703f03a2d44660a7e2d34426d86c53b595) explains why a failed named witness does not rule out an integral fill.
