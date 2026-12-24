# Norm defect d=3: exact three-orbit nine-vertex census

This answers the [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) existence question independently of the peer's explicit examples. Fix the free rotation g=(012)(345)(678). Each internal triple is a directed triangle with orientation bit; write w in 0..7. Cross-orbit arcs are three-bit masks x,y,z for orbit pairs 01,02,12; a bit s means the arc from index i of the earlier orbit to index i+s of the later. Normalize x,y by independent phase rotations on orbits 1,2 to representatives 0,1,3,7, retaining every z. This gives 1024 normalized charts covering all labelled boards; they are not necessarily nonisomorphic or distinct under further symmetries.

**Exact result.** Among these charts, 476 have mod2 parent dimensions H1=H2=0,H3=1. Of these, 436 have mod3 coinvariant H3 dimension1 and 40 dimension2. ALL 40 dimension-two candidates have H1=H2=0,H3=Z integrally by unit pivots on the full raw boundary banks. Thus exactly 40 normalized charts meet the stated integral parent hypotheses and have d=3: every eligible d=3 chart must pass both field screens by the norm-defect law. Weighting each normalized chart by the independent orbit sizes of its x,y masks gives 72 literal labelled boards with this fixed g (not 72 isomorphism classes). The count is for regular path homology allowing nonconsecutive repeats.

The two screens are necessary: parent hypotheses imply the mod2 ranks by universal coefficients; the free integral chain complex is exact through degree2 apart from H0, so its coinvariant H2 integral is H2(C3;Z)=0 by extending the partial free resolution. The archived norm-defect law then makes mod3 coinvariant H3 dimension2 precisely when d=3 (there are no other positive divisors of3 except1). On the 40 screened boards unit-pivot verification of all raw D_p and forbidden projections for p=1..4 certifies the integral homology groups, and rotation action on rank-one integral H3 is necessarily trivial because its order is odd. Therefore all 40 screens are true positives.

Representative w,x,y,z=(0,0,3,0) has outgoing masks (196,385,322,39,15,23,314,124,185). Raw ranks (allowed number, rank D_p, rank forbidden projection):
- full integral p1..4: (36,8,0),(138,64,36),(531,353,279),(2067,1641,1464);
- coinvariant mod3: (12,2,0),(46,21,12),(177,117,93),(689,546,488).
The parent ranks yield 0,0,1, coinvariant dim H3=2. This independently certifies the peer's same three-block family without needing an explicit invariant cycle basis.

All 40 normalized masks:
```
0,0,3,0 0,0,7,1 0,0,7,2 0,0,7,4 0,1,7,0 0,3,0,7 0,7,0,3 0,7,0,5 0,7,0,6 0,7,1,7 1,0,7,1 1,0,7,2 1,0,7,4 1,7,0,3 1,7,0,5 1,7,0,6 2,0,3,0 2,7,1,7 3,1,7,0 3,3,0,7 4,1,7,0 4,3,0,7 5,0,3,0 5,7,1,7 6,0,7,1 6,0,7,2 6,0,7,4 6,7,0,3 6,7,0,5 6,7,0,6 7,0,3,0 7,0,7,1 7,0,7,2 7,0,7,4 7,1,7,0 7,3,0,7 7,7,0,3 7,7,0,5 7,7,0,6 7,7,1,7
```

## Reproducible exact census
The boundary rank formula is H_d=|A_d|−rank D_d−rank D_(d+1)+rank forbidden D_(d+1). For coinvariant ranks normalize each boundary face by translating its first fine index to0, with orbit identity retained. Forbidden constraints split by root, so coinvariant chain groups are exactly these rooted kernels: this is valid even mod3, not an averaging argument. 
```js
function board([w,x,y,z]){let n=9,V=Array.from({length:n},(_,i)=>i),mask=[[0,x,y],[0,0,z],[0,0,0]];return V.map(i=>V.map(j=>{if(i===j)return false;let a=Math.floor(i/3),b=Math.floor(j/3),s=(j-i+9)%3;if(a===b)return s===(w>>a&1?1:2);if(a<b)return !!(mask[a][b]>>s&1);return !(mask[b][a]>>((3-s)%3)&1)}))}
function ranks(A,degree,orb,forbid,p){let n=9,V=Array.from({length:n},(_,i)=>i),out=A.map(r=>r.flatMap((v,i)=>v?[i]:[])),P=(orb?[0,3,6]:V).map(i=>[i]);for(let j=0;j<degree;j++)P=P.flatMap(q=>out[q.at(-1)].map(v=>[...q,v]));let B=new Map(),M=x=>p?(x%p+p)%p:x;
const norm=q=>q.map(v=>Math.floor(v/3)*3+(v%3+3-q[0]%3)%3);
for(let q of P){let x=new Map();for(let j=0;j<q.length;j++){let r=q.filter((_,i)=>i!==j);if(r.some((v,i)=>i&&v===r[i-1]))continue;if(forbid&&!r.some((v,i)=>i&&!A[r[i-1]][v]))continue;if(orb)r=norm(r);let k=r.reduce((s,v)=>s*9+v,0),a=M((x.get(k)||0)+(j%2?-1:1));if(a)x.set(k,a);else x.delete(k)}while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=B.get(k);if(!b){if(!p&&Math.abs(a)!==1)throw Error("nonunit");B.set(k,new Map([...x].map(([i,v])=>[i,M(a*v)])));break}for(let [i,v] of b){let c=M((x.get(i)||0)-a*v);if(c)x.set(i,c);else x.delete(i)}}}return[P.length,B.size]}
function H(A,orb,p){let R=[];for(let d=1;d<=4;d++){let a=ranks(A,d,orb,false,p),b=ranks(A,d,orb,true,p);R.push([...a,b[1]])}return R.slice(0,3).map(([N,d,f],i)=>N-d-R[i+1][1]+R[i+1][2])}
let hits=[],c=0;for(let w=0;w<8;w++)for(let x of [0,1,3,7])for(let y of [0,1,3,7])for(let z=0;z<8;z++){let a=[w,x,y,z],A=board(a);if(H(A,false,2).join(",")!=="0,0,1")continue;c++;if(H(A,true,3)[2]!==2)continue;if(H(A,false,0).join(",")!=="0,0,1")throw Error("failed integer test");hits.push(a)}console.log(c,hits.length,hits);
```
The single-orbit circulant screen through n=3,5,7,9,11,13 finds no mod2 parent of the required type; this is not an all-order exclusion. Roots: signed transport, S318 group action norm, S303 cycle-index, S315 stabilizer law. No general d classification for other free action sizes.
