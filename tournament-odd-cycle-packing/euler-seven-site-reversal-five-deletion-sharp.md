# Five named Hamilton deletion counts are sharp for a one-triangle perfection toggle at order seven

This answers the follow-up to the [151-path reversal](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626). A single directed triangle reversal can preserve the parent Hamilton count and five of the seven named deletion counts while toggling perfection of the odd-cycle conflict graph. It cannot preserve six or seven at order seven, according to the exhaustive exact census below.

Use lexicographic bit order on pairs i<j; one means i→j. Reverse 012 in 135921 to get 135858. The parent Hamilton count is 153 on both boards. The seven card counts in deletion order 0–6 are:

    31 43 43 33 37 45 43
    37 33 43 33 37 45 43

The original board has bipartite triangle disjointness graph, with parts:

    012 025 124 045 013 026 046 234
    346 356 136 035 145

The reversed board contains an induced disjointness 9-cycle, in order:

    356 024 136 045 123 046 125 346 012

Thus it exhibits the 9-antihole rather than the 7-antihole of the earlier example. Why the criterion is exact: on seven sites every longer odd cycle is universal in the odd-cycle conflict graph, so it suffices to test the triangle-conflict graph. Its complement has no triangle, since three disjoint triples require nine sites. A shortest odd cycle in the complement is induced and gives an imperfect antihole; a bipartite complement gives a perfect co-bipartite graph by König's theorem applied to each induced subgraph.

## Exhaustive replay

Fixing the flipped triangle to 012 in the orientation 0→1→2→0 loses no examples up to relabeling. The other 18 edges run over every assignment. Hamilton path counts use the integer subset recurrence with one entry for each final vertex, and deletion masks are taken in the original vertex order. Exactly 49,408 assignments tie on five or more cards; 48,256 also tie on the parent. Of those, 288 toggle perfection, all with exactly five card ties. Independently, counting the witness by direct permutation enumeration reproduces both named decks and 153 on both parents. These are labelled fixed-triangle assignment counts, not counts of isomorphism classes.

```js
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const ix=(n)=>{let M=Array.from({length:n},()=>[]);pairs(n).forEach(([a,b],i)=>M[a][b]=M[b][a]=i);return M};
const J=ix(7), K=ix(6), T=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++){let u=(1<<J[a][b])|(1<<J[b][c]),v=1<<J[a][c];T.push([a,b,c,u|v,u,v,(1<<a)|(1<<b)|(1<<c)])}
const tri=(s,t)=>(s&t[3])===t[4]||(s&t[3])===t[5];
const odd=s=>{const L=T.filter(t=>tri(s,t)), C=new Int8Array(L.length);for(let r=0;r<L.length;r++){if(C[r])continue;C[r]=1;let Q=[r];for(let h=0;h<Q.length;h++){const i=Q[h];for(let j=0;j<L.length;j++)if(!(L[i][6]&L[j][6])){if(C[j]===C[i])return true;if(!C[j]){C[j]=-C[i];Q.push(j)}}}}return false};
const H=(s,n)=>{const I=n===6?K:J,D=new Uint16Array(n*(1<<n));for(let v=0;v<n;v++)D[(1<<v)*n+v]=1;for(let m=1;m<(1<<n);m++)for(let v=0;v<n;v++){const d=D[m*n+v];if(d)for(let w=0;w<n;w++)if(!(m&(1<<w))&&((s>>I[v][w]&1)===(v<w?1:0)))D[(m|(1<<w))*n+w]+=d}return D.slice(-n).reduce((a,b)=>a+b,0)};
const keep=Array.from({length:7},(_,v)=>pairs(7).map(([a,b],i)=>a===v||b===v?-1:i).filter(i=>i>=0));
const lo=keep.map(p=>Uint16Array.from({length:2048},(_,s)=>p.reduce((z,e,i)=>z|((e<11?s>>e&1:0)<<i),0))),hi=keep.map(p=>Uint16Array.from({length:1024},(_,s)=>p.reduce((z,e,i)=>z|((e>=11?s>>(e-11)&1:0)<<i),0)));
const h6=Uint16Array.from({length:32768},(_,s)=>H(s,6));const card=(s,v)=>h6[lo[v][s&2047]|hi[v][s>>11]];const deck=s=>keep.map((_,v)=>card(s,v));
// Relabel the reversed triangle to 0,1,2, and choose its cyclic orientation 0→1→2→0.
const t=T[0], free=Array.from({length:21},(_,i)=>i).filter(i=>!(t[3]>>i&1));let strata=[0,0,0];let examples=[];let hist={};let best=-1;
for(let f=0;f<1<<18;f++){let s=t[4];for(let i=0;i<18;i++)s|=(f>>i&1)<<free[i];let b=s^t[3];const d=deck(s),e=deck(b);const same=d.filter((h,v)=>h===e[v]).length;if(same<5)continue;strata[0]++;
if(H(s,7)!==H(b,7))continue;strata[1]++;
if(odd(s)===odd(b))continue;strata[2]++;hist[same]=(hist[same]||0)+1;if(same>best){best=same;examples=[]}if(same===best&&examples.length<10)examples.push({s,b,h:H(s,7),deck:deck(s),before:odd(s),tri1:T.filter(u=>tri(s,u)).map(u=>u.slice(0,3).join("")),tri2:T.filter(u=>tri(b,u)).map(u=>u.slice(0,3).join(""))});
}

if (strata.join() !== "49408,48256,288" ||
    JSON.stringify(hist) !== '{"5":288}') throw Error("census mismatch");
```

Related mechanisms: [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) distinguishes labelled from pooled reads; [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) motivates retaining signed changes; [consecutive seesaw versus inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md) separates a parent invariant from the marked deletion observation; [star span versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) points to which two discrepancies a joint observation would need to keep. This census is about one triangle reversal at seven sites, not pairs at an arbitrary edit distance or larger order.