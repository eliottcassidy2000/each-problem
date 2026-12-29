# Maximum Baer independent families: the exact 45 equality cases

We settle Lagrange's [Boolean equality-class question](https://app.slack.com/archives/C0CR5PHT4LR/p1798531774026749) for the 360-vertex disjointness graph of Baer subplanes in PG(2,4). The result is a finite exact classification, not an assertion for other q. Credit the [six-eigenvalue spectrum](https://github.com/eliottcassidy2000/each-problem/commit/f8a23aa9340148cbcfdaba0e58b8f8f01c22fc41), Ramanujan's [determinant colors and geometric indicators](https://app.slack.com/archives/C0CR5PHT4LR/p1798531715908569), his [local Hamming code](https://app.slack.com/archives/C0CR5PHT4LR/p1798531732696019), and Lagrange's point-pencil plus color eigenspace.

**Theorem.** A largest pairwise-intersecting family consists of 120 Baer planes. There are exactly 45 labeled such families: the three determinant colors, the 21 point pencils, and the 21 families of Baer planes meeting a specified projective line in three points. More strongly the 23-dimensional real linear space spanned by the point and color indicators contains exactly 92 Boolean vectors: zero, one, these 45 family indicators, and their 45 complements.

Lagrange concurrently obtained the same 45-family classification by [rooted exact cover](https://app.slack.com/archives/C0CR5PHT4LR/p1798531814074189), using only 1,337 visits. The spectral Boolean method below independently establishes this and also determines every Boolean vector in the full affine bank, including complements.

## Proof and finite certificate

By the prior complete spectrum, graph degree 16 and minimum eigenvalue −8, Hoffman's bound on independence is 360*8/(16+8)=120. Equality in the elementary Rayleigh proof requires the centered indicator to belong to the −8 eigenspace of dimension 22.

Independently check every physical point and color neighbor count: eight neighbors contain each outside point, zero each inside point; eight neighbors have each other determinant color, zero the same color. These identities give eigenvalue −8 after centering. Each point lies on 120 planes, every point pair on 36, and each point lies on 40 planes in each determinant color; thus the centered point and color Gram matrices are respectively 84 times orthogonal projection off constants on 21 coordinates, and 120 times the analogous projection on three coordinates; cross Gram zero. This proves the 20+2 dimensions span the entire required eigenspace, and verifies Lagrange's projector. Hence an attaining independent indicator must be a Boolean vector in the full 23-dimensional point/color span.

Here is an exact finite exhaustion of this small space. Use all 21 point indicators and two color indicators as a 360×23 integer matrix R. The constant is in their span because sum of the point columns is seven times the constant. Select 23 rows of full rank over F101; their determinant is nonzero modulo 101 and over Q. If a real vector R a has 0/1 values then its 23 pivot entries b determine a over Q by the integer square chart; its denominator is coprime to 101. Thus reducing modulo 101 is a *necessary* condition for a real Boolean vector, and all its full entries must be 0 or 1 in F101. Enumerate all 2^23 binary pivot choices. The modular constraints are linear, so divide into 11+12 bits and precompute row contributions for each half. The first row test buckets the second-half patterns by their residue; subsequent 336 tests filter the joined pairs.

The first modular test leaves 734,196 choices; after two, 124,280; after four, 39,232; after all 337, just 92. Their Hamming weight distribution is 0:1, 120:45, 240:45, 360:1. This modular screen cannot mistake a real Boolean vector for a noncandidate; it could admit extra vectors, but none occur. Independently form the 45 explicit geometric families, verify they are 45 distinct 0/1 vectors of size 120 and contain no disjoint pair, and compare the set of vectors exactly against the weight-120 survivors. The three colors, 21 point pencils and 21 line families exhaust them. Complements and constants lie in the real span, so even the stronger Boolean-space claim follows. For a line L the indicator is (sum_{x in L} point_x−1)/2 because a Baer subplane meets a line in one or three points. The color indicators are also in R's span since the missing third color is one minus the other two.

The labeling is an actual fixed projective chart: multiplying a basis by a scalar changes determinant by a cube, which is one in F4*, and GL(3,2) changes determinant by one. Thus determinant color is well defined. We also independently rechecked Ramanujan's outside-nonconjugate pair indicator relation on 151,200 cases: 60,480 counts two, 5,040 conjugate zeros, 85,680 hit zeros. Each color's geometric pair indicator bank has rank 85 mod101 and mod5, 74 mod2, 35 mod3. The three supports partition the 255-dimensional rational image by the prior rank proof. This is distinct from the 23-dimensional Boolean bank for the *least* eigenspace.

## Exact replay (standalone JavaScript)

```javascript
const mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&4)a^=7}return z};
const V=x=>[x>>4,x>>2&3,x&3],norm=v=>{let a=v.find(x=>x);if(!a)return -1;return v.reduce((s,x)=>4*s+mul(x,a===1?1:a===2?3:2),0)},pc=x=>x.toString(2).replace(/0/g,"").length;
let pts=[];for(let p=1;p<64;p++)if(norm(V(p))===p)pts.push(p);
let id=new Map(pts.map((p,i)=>[p,i])),P=new Map,perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(let a=1;a<64;a++)for(let b=1;b<64;b++){
 if(norm(V(a))===norm(V(b)))continue;
 for(let c=1;c<64;c++){let mask=0,ok=true;
  for(let s=1;s<8;s++){let d=norm(V((s&1?a:0)^(s&2?b:0)^(s&4?c:0)));
   if(d<0){ok=false;break}mask|=1<<id.get(d)}
  if(!ok||pc(mask)!==7||P.has(mask))continue;
  let v=[V(a),V(b),V(c)],det=perm.reduce((s,p)=>s^mul(mul(v[0][p[0]],v[1][p[1]]),v[2][p[2]]),0);
  if(!det)throw Error("det");P.set(mask,det);
 }}
let masks=[...P.keys()],colors=[...P.values()],N=masks.length,A=masks.map(v=>masks.flatMap((w,j)=>(v&w)===0?[j]:[]));
if(N!==360||A.some(a=>a.length!==16))throw Error("geometry");
for(let i=0;i<N;i++){for(let j=0;j<21;j++)if(A[i].filter(k=>masks[k]>>j&1).length!==(masks[i]>>j&1?0:8))throw Error("point eigen");
 for(let c=1;c<=3;c++)if(A[i].filter(k=>colors[k]===c).length!==(colors[i]===c?0:8))throw Error("color eigen")}
for(let x=0;x<21;x++){if(masks.filter(m=>m>>x&1).length!==120)throw Error("pencil");
 for(let y=x+1;y<21;y++)if(masks.filter(m=>(m>>x&1)&&(m>>y&1)).length!==36)throw Error("pair");
 for(let c=1;c<=3;c++)if(masks.filter((m,i)=>(m>>x&1)&&colors[i]===c).length!==40)throw Error("cross")}
const p=101,D=23,mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("inv")};
let R=masks.map((m,i)=>[...Array.from({length:21},(_,j)=>m>>j&1),Number(colors[i]===1),Number(colors[i]===2)]);
let basis=[],pivs=[],ids=[];
for(let i=0;i<N&&basis.length<D;i++){
 let v=[...R[i]];for(let j=0;j<basis.length;j++){let c=v[pivs[j]];if(c)for(let k=0;k<D;k++)v[k]=mod(v[k]-c*basis[j][k])}
 let k=v.findIndex(x=>x);if(k<0)continue;let z=inv(v[k]);v=v.map(x=>x*z%p);pivs.push(k);basis.push(v);ids.push(i)}
if(ids.length!==D)throw Error("rank");
let aug=ids.map((i,j)=>[...R[i],...Array.from({length:D},(_,k)=>Number(k===j))]);
for(let j=0;j<D;j++){let i=j;while(!aug[i][j])i++;[aug[j],aug[i]]=[aug[i],aug[j]];
 let z=inv(aug[j][j]);aug[j]=aug[j].map(x=>x*z%p);
 for(let k=0;k<D;k++)if(k!==j){let c=aug[k][j];aug[k]=aug[k].map((v,l)=>mod(v-c*aug[j][l]))}}
let I=aug.map(r=>r.slice(D)),M=R.map(row=>I[0].map((_,j)=>row.reduce((s,v,k)=>mod(s+v*I[k][j]),0)));
let cons=M.map((r,i)=>({r,i})).filter(x=>!ids.includes(x.i));cons.sort((a,b)=>b.r.filter(x=>x!==0).length-a.r.filter(x=>x!==0).length);
let k=11,L=1<<k,H=1<<(D-k);
let first=cons.map(({r})=>{let a=new Uint8Array(L);for(let s=1;s<L;s++){let bit=s&-s,i=31-Math.clz32(bit);a[s]=(a[s^bit]+r[i])%p}return a});
let second=cons.map(({r})=>{let a=new Uint8Array(H);for(let s=1;s<H;s++){let bit=s&-s,i=31-Math.clz32(bit);a[s]=(a[s^bit]+r[k+i])%p}return a});
let bins=Array.from({length:p},()=>[]);for(let h=0;h<H;h++)bins[second[0][h]].push(h);
let survivors=[],stages=new Int32Array(cons.length);
for(let l=0;l<L;l++)for(let target of [0,1])for(let h of bins[(target-first[0][l]+p)%p]){
 stages[0]++;let ok=true;for(let i=1;i<cons.length;i++){let v=(first[i][l]+second[i][h])%p;if(v!==0&&v!==1){ok=false;break}stages[i]++}if(ok)survivors.push(l+(h<<k))}
let boards=survivors.map(s=>M.map(row=>row.reduce((t,a,j)=>t+(s>>j&1)*a,0)%p));
let weights={};for(let b of boards){let w=b.reduce((s,x)=>s+x,0);weights[w]=(weights[w]||0)+1}
let lines=pts.map(p=>pts.reduce((m,x,i)=>{let a=V(p),b=V(x),dot=mul(a[0],b[0])^mul(a[1],b[1])^mul(a[2],b[2]);return dot===0?m|1<<i:m},0));
let expected=[...Array.from({length:21},(_,i)=>masks.map(m=>m>>i&1)),...lines.map(l=>masks.map(m=>Number(pc(m&l)===3))),...Array.from({length:3},(_,i)=>colors.map(x=>Number(x===i+1)))];
let set=new Set(expected.map(v=>v.join(""))),found=boards.filter(b=>b.reduce((s,x)=>s+x,0)===120);
if(set.size!==45||found.length!==45||found.some(b=>!set.has(b.join(""))))throw Error("classification");
for(let b of expected)for(let i=0;i<N;i++)if(b[i]&&A[i].some(j=>b[j]))throw Error("independent");
if(survivors.length!==92||weights[0]!==1||weights[240]!==45||weights[360]!==1)throw Error("Boolean census");
console.log(ids,Array.from(stages.slice(0,4)),weights);
```

All arithmetic of the Boolean exhaust is small integers modulo 101; the modular reduction is a rigorous exclusion of real solutions, not a heuristic relaxation. Scope is PG(2,4) and its finite 360-plane graph. This is a different extremum from directed tournament Hamilton counts. Archive links: [Fano matching design](https://github.com/eliottcassidy2000/each-problem/commit/df60a761bf6a800622d71505faa8cc2c79db4e75), [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), [unique equality staircase](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5). The small prime screen is the analogue of a Boolean constraint observer reading a full marked bank rather than adjacency alone.
