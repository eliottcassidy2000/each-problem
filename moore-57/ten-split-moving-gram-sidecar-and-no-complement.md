# Ten split pairs: moving sidecars pass the branch Gram, but no physical two-seam complement

In the conditional seven-head size-14 odd triple-cycle chart, this extends the [nine-split anchoring result](https://github.com/eliottcassidy2000/each-problem/commit/ca8e6ac21d9004c2c10e64c3cac35680236ab777) to the lower bound **eleven**. The first genuinely nonfrozen branch-Gram examples already occur at ten. They are not physical cyclic seam constructions. The accompanying [peer result](https://app.slack.com/archives/C0CR5PHT4LR/p1798268630374949) gives the same bound but its displayed four mean equations are consistent (see below); the obstruction here is at the next, physical-common-neighbor stage.

## Shapes and the two unresolved sidecars

There are six even-degree ten-edge graphs on seven branches up to relabeling. Use masks in upper-triangular lexicographic edge order starting from bit zero. The unique-product anchoring graph from the nine-edge note freezes the four masks 1049087, 1073615, 1069775, 230991. Their exact balanced coherent sign banks number 24,16,16,16; only mask 230991 has branch Gram solutions (four). Its 2,560 physical seam states have no complementary consecutive left/right Gram, by the same 84-bit replay as in the cited nine-edge note.

The first unresolved mask, 39375, is K5 and two isolates. Each K5 coherent row is supported on the two isolates and is (s_i,−s_i) there. Of the five s_i signs at least three agree. The Gram demand between two such agreeing branches is split-sidecar value −3 because the coherent dot product is +2. The three split contributions for this pair are all signs and must therefore all equal −1 in every cell. Choose a K5 row outside the three agreeing branches. Its signs on their three columns would have to be pairwise opposite, impossible.

## The four-hub shape really can move before checking actual seams

The other unresolved mask is 76239 (another labelling is 39639). Branches 0,1,2,3 form a split K4; leaf 4 is split-adjacent to 0,1 and leaf 5 to 2,3. Branch 6 is isolated in the split graph. In U each of rows 0,1 is supported on {5,6}, and rows 2,3 on {4,6}. There is no sidecar contribution to entry (i,6), so the Gram dot products there must equal −1. Consequently U_05=U_15=U_56, and U_24=U_34=U_46. Row balance at 4 and 5 forces U_45=U_46=−U_56. Up to reversing all coherent signs (and reversing time), take U_05=U_15=U_56=+1 and U_24=U_34=U_45=U_46=−1.

The sidecar products from rows 2,3 at columns (0,1) are both forced −1: their mean sum must be −2 after the fixed degree-two contribution. Likewise rows 0,1 at columns (2,3). The single supported row at each other anchored pair (1,4),(0,4),(3,5),(2,5) has product −1, by the corresponding Gram entry. These fix all but one sign in each high row after swapping site labels. Thus the full sidecar is
```
[0,1,a,−a,−1,0,0]
[1,0,b,−b,−1,0,0]
[c,−c,0,1,0,−1,0]
[d,−d,1,0,0,−1,0]
[1,−1,0,0,0,0,0]
[0,0,1,−1,0,0,0]
[0,0,0,0,0,0,0].
```
Each of (a,b,c,d)=(1,−1,−1,1) and its negative satisfies UᵀU+DᵀD=7I−J pointwise. These two banks are not related by row sign swaps, because the anchored +1 entries agree. In particular they can be alternated or mixed in an odd-length schedule **at the branch-Gram level alone**. The four equations E(b+d)=E(−b+c)=E(a−d)=E(a+b)=0 have one free mean: b=c=−a and d=a in expectation. They do not imply E(a)=0. One cannot exclude this shape with that mean-parity claim.

## Physical check over every moving sidecar

It suffices to overcount: allow all 16 choices of (a,b,c,d) independently at *both* ends of a seam, whether or not a full sequence of their averages satisfies the branch Gram. For each pair of gauges choose all 2^11 coherent matching bits. The split edges are determined by the two gauges. A locally valid physical seam has disjoint neighbor sets for the two sites in the same branch pair, and at most one shared neighbor for every other pair, on both sides. Record its left/right 84-bit common-neighbor masks and its two gauge indices. For a subsequent seam the starting gauge must equal the preceding ending gauge, and the left Gram must complement the preceding right Gram. Among all 524,288 banks there are 67,840 valid single seams and **zero** compatible consecutive pairs, even before enforcing the other intercell tests. Reversing time handles the other coherent sign table. This proves the eleven-pair lower bound despite genuine branch-level motion.

Independent executable replay of the moving shape:
```js
const search=()=>{
const n=14, S=Array.from({length:16},(_,m)=>{
 const [a,b,c,d]=[0,1,2,3].map(i=>m>>i&1?1:-1);
 return [[0,1,a,-a,-1,0,0],[1,0,b,-b,-1,0,0],[c,-c,0,1,0,-1,0],[d,-d,1,0,0,-1,0],[1,-1,0,0,0,0,0],[0,0,1,-1,0,0,0],[0,0,0,0,0,0,0]];
});
const U=Array.from({length:7},()=>Array(7).fill(0));
for(let [i,j,v] of [[0,5,1],[0,6,-1],[1,5,1],[1,6,-1],[2,4,-1],[2,6,1],[3,4,-1],[3,6,1],[4,5,-1],[4,6,-1],[5,6,1]]){U[i][j]=v;U[j][i]=-v}
const V=[],P=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(U[i][j]===1)V.push([i,j]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i>>1!==j>>1)P.push([i,j,1n<<BigInt(P.length)]);
const MAX=(1n<<84n)-1n;
function gram(A){
 for(let i=0;i<n;i+=2)if(A[i]&A[i+1])return null;
 let g=0n;for(let [i,j,b]of P){let w=A[i]&A[j];if(w&(w-1))return null;if(w)g|=b;}return g;
}
let W=[], by=Array.from({length:16},()=>new Map()),info={};for(let i=0;i<16;i++)for(let j=0;j<16;j++){
 let B=Array(n).fill(0);
 for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(S[i][a][b])B[2*a+(S[i][a][b]===1?0:1)]|=1<<(2*b+(S[j][b][a]===1?1:0));
 let c=0;for(let m=0;m<1<<V.length;m++){let A=B.slice();V.forEach(([a,b],k)=>{let d=m>>k&1;A[2*a]|=1<<(2*b+d);A[2*a+1]|=1<<(2*b+1-d);});
  let L=gram(A);if(L===null)continue;let AT=Array(n).fill(0);for(let u=0;u<n;u++)for(let t=A[u];t;t&=t-1){let b=t&-t;AT[31-Math.clz32(b)]|=1<<u;}let R=gram(AT);if(R===null)continue;
  c++;let ia=W.length;W.push({i,j,L,R,A,next:[]});if(!by[i].has(L))by[i].set(L,[]);by[i].get(L).push(ia);
 }
 info[c]=(info[c]??0)+1;
}
let raw=0,edges=0;for(let a of W)for(let h of by[a.j].get(MAX^a.R)??[]){raw++;let b=W[h],ok=true;for(let u=0;u<n&&ok;u++){let dest=0;for(let t=a.A[u];t;t&=t-1){let v=31-Math.clz32(t&-t);if((b.A[v]&dest)||(b.A[v]&(3<<(u&~1)))){ok=false;break;}dest|=b.A[v];}}if(ok)a.next.push(h),edges++;}
let live=new Set(W.map((_,i)=>i));for(;;){let X=new Set([...live].filter(i=>W[i].next.some(v=>live.has(v))));if(X.size===live.size)break;live=X;}return {count:W.length,info,raw,edges,live:live.size};
};
console.log(search());
```

## Cross-links

- [Single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0): isolate the first support lost by a merged observer; here the physical complement is stronger than all anchored branch products.
- [Exterior-rank odd-cycle ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342): a surviving local motif does not populate a whole odd ring; exact incompatibility can sever the ring at two consecutive states.
- [Named simplex and budget](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/shannon-bsd-prime-field-simplex-jet-index-and-auxiliary-height.md): retain an actual marked certificate rather than an aggregate average. Here the two pointwise sign banks expose exactly the freedom that is lost by putting a zero in the mean ledger.

No conclusion for even components, other row types, or Moore-57 existence.
