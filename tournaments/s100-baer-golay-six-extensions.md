# S100 transfer: Baer partitions, six Golay extensions, and independent Fano tournament ports

The [S100 source](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb) links PG(2,4), three Baer subplanes, and the extended Golay code. This is a genuine finite-geometry chain, but neither the projective-plane point counts nor the code imply forbidden Hamilton numbers. In particular the [S97 transfer](https://github.com/eliottcassidy2000/each-problem/commit/cee0c0c65baeed99363dc241c3fb69138f488b6c) proved the seven Paley triangles are one of TWO disjoint Fano decompositions, not the entire cyclic-triple set. The actual bridge below keeps the marked extension coordinates.

## All-q Baer partition and line-ownership law

View PG(2,q²) as nonzero elements of F_(q^6) modulo F_(q²)^*. The subgroup from F_(q³)^* has size (q³−1)/(q−1)=q²+q+1 because the two subfields meet in F_q. Its cosets are Baer subplanes: multiplication by a coset representative is a projective linear change of coordinates, and F_(q³) spans a three-dimensional F_(q²)-space (the two subfields are linearly disjoint over F_q). Their number is (q⁴+q²+1)/(q²+q+1)=q²−q+1. They partition all geometric points.

Every projective line meets any such subplane in either 1 or q+1 points. The two-dimensional F_(q²) line subspace has F_q dimension four, and the Baer F_q subspace dimension three; their intersection has dimension at least one and at most two, since the Baer subspace spans the whole F_(q²)-space. Quotienting the intersection by F_q^* gives the asserted point counts. Since the Baer subplanes partition all points, a line is owned by exactly one subplane in which it meets q+1 points, and meets each other one in exactly one point (solve q²+1=q²−q+1+s q).

For q=2 there are exactly 360 Baer subplanes in PG(2,4), and 960 partitions into three. There are 2,880 disjoint pairs; their complements are again Baer subplanes, so every disjoint pair determines exactly one partition. The latter fact is also geometric: each projective line meets two disjoint Fano subplanes in 1 or 3 points, not 3+3. It therefore meets the 7-point complement in 1 or 3 points, giving a Steiner triple system on the complement (every pair has exactly one third point on its line). The seven resulting lines intersect pairwise on the complement, proving this is a Fano subplane. Counting by symmetry, each Baer subplane belongs to eight partitions and has sixteen disjoint partners. The finite counts have independent replay below.

## The three extra points: six extensions, not 960 different codes

Use binary coordinates 0..20 for plane points and coordinates 21..23 for three fresh marks. Let C0 be the span of every 5-point line plus ALL three marks. Each generator has weight 8, any two distinct generators intersect in four coordinates, hence C0 is doubly even and self-orthogonal. Its rank is 10 (exact binary elimination below), so its orthogonal quotient C0^perp/C0 has dimension four and 16 cosets.

Given a Baer subplane F, augment its seven points with one of the three marks. This vector has weight 8 and lies in C0^perp: the intersection of F with a line is 1 or 3, plus the extra mark gives an even count. For any partition F1,F2,F3, assign the three distinct marks and adjoin those three octads. They are pairwise disjoint, and their sum is the all-ones vector already in C0 (sum all 21 augmented lines).

The exact coset computation reveals:
- Exactly three Baer types, each containing 120 subplanes. For a fixed mark the 120 vectors of a type are in the same coset, while different types are in distinct cosets. Changing the mark permutes the three corresponding positions in the 3×3 singular-coset bank.
- Every disjoint pair has different types. Indeed if two disjoint subplanes augmented with the same mark were in the same coset, their dot product would equal self-dot modulo two (zero), whereas they intersect at that mark alone. Thus every partition has one of each type.
- The quotient has precisely nine nonzero singular cosets (weight divisible by four). There are six totally singular two-dimensional subspaces, exactly the six matchings of the three Baer types with the three marks. Each corresponding extension is doubly even, self-dual of dimension 12, and occurs for exactly 960 of the 5,760 ordered assignments.
- Each of these six extensions has the extended Golay weight enumerator 1+759 z^8+2576 z^12+759 z^16+z^24; in particular [24,12,8]. Hence every doubly-even self-dual extension of THIS fixed marked C0 is one of these six codes. This does not assert that the six codes are inequivalent under coordinate permutations (permuting the extra marks exchanges them).

This replaces the numerical "21+3=24" with a literal gluing mechanism and counts precisely how many distinct labeled codes the many geometric partitions produce.

## Independent tournament realization for each Baer partition

Orient each of the 21 lines of PG(2,4) as a regular five-tournament, with the owner's internal Fano triple cyclic. For a prescribed cyclic orientation of that triple there are exactly six extensions: choose the direction of the edge joining the two outside singleton points x,y and choose the unique internal point beaten by the winning outside vertex. The other outside vertex beats the complementary two, and each inside vertex beats exactly one outside vertex. Thus every line has 12 choices and the independent pair partition gives precisely 12^21 labeled regular tournaments on the 21 points satisfying these local conditions.

Each of the three Baer subplanes independently acquires an oriented Fano board from the 128 possibilities in S97, with 112 having H=171 and 16 having H=189. The exact number of full line-oriented boards with exactly k Paley-type Baer shores is
```
binom(3,k) * 16^k * 112^(3-k) * 6^21.
```
These are Hamilton counts of internal seven-point shores, not the global 21-point Hamilton count. The ownership construction extends to q even: each line has q+1 owner points with a prescribed regular tournament, and q(q−1) outside points. Pair the outside points; each pair may be oriented either way, with the winning endpoint beating q/2 owner points and the other the complementary q/2+1. Between any two outsider pairs orient a checkerboard of arcs (two choices) so each vertex wins once against the other pair. Every inside and outside vertex then has q²/2 out-neighbors. For each fixed pairing there are at least (2 binom(q+1,q/2))^p * 2^binom(p,2) extensions per line, p=q(q−1)/2, independently of the prescribed regular owner tournaments. This is a concrete all-field line-factor construction.

## Exact finite replay

Use F4 with x²+x+1=0, lexicographically normalized projective triples. Generate all Fano subplanes as F2-spans of F4 bases, with second/third basis vectors independently rescaled. This covers the full Baer family; the counts are literal finite arithmetic.
```js
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c}
function inv(a){return a===1?1:a===2?3:2}
function wt(m){let q=0;while(m){q++;m&=m-1}return q}
let P=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)if([a,b,c].find(x=>x)===1)P.push([a,b,c]);
let idx=new Map(P.map((v,i)=>[v.join(""),i]));
let lines=P.map(a=>P.reduce((s,b,i)=>(mul(a[0],b[0])^mul(a[1],b[1])^mul(a[2],b[2]))===0?s|1<<i:s,0));
function det(a,b,c){return mul(a[0],mul(b[1],c[2])^mul(b[2],c[1]))^mul(a[1],mul(b[0],c[2])^mul(b[2],c[0]))^mul(a[2],mul(b[0],c[1])^mul(b[1],c[0]))}
let sub=new Set;
for(let a of P)for(let b of P)for(let c of P)if(det(a,b,c))for(let s=1;s<4;s++)for(let t=1;t<4;t++){
 let vs=[a,b.map(x=>mul(x,s)),c.map(x=>mul(x,t))],m=0;
 for(let z=1;z<8;z++){let x=[0,0,0];for(let j=0;j<3;j++)if(z>>j&1)for(let k=0;k<3;k++)x[k]^=vs[j][k];
  let f=inv(x.find(x=>x));x=x.map(y=>mul(y,f));m|=1<<idx.get(x.join(""));
 }sub.add(m)
}
let arr=[...sub].sort((a,b)=>a-b),full=(1<<21)-1,spreads=[],disjoint=0;
for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)if(!(arr[i]&arr[j])){
 disjoint++;let c=full^arr[i]^arr[j];if(!sub.has(c))throw Error("complement");
 if(c>arr[j])spreads.push([arr[i],arr[j],c]);
}
if(sub.size!==360||spreads.length!==960||disjoint!==2880)throw Error("plane");
let rows=lines.map(x=>x|7<<21),basis=Array(24).fill(0);
for(let r0 of rows){let r=r0;for(let k=23;k>=0;k--)if(r>>k&1){if(basis[k])r^=basis[k];else{basis[k]=r;break}}}
if(basis.filter(Boolean).length!==10)throw Error("rank");
function red(r){for(let k=23;k>=0;k--)if((r>>k&1)&&basis[k])r^=basis[k];return r}
let ht={};for(let f of arr){let g=red(f|1<<21);ht[g]=(ht[g]||0)+1}
if(Object.values(ht).sort().join(",")!=="120,120,120")throw Error("types");
let ext=new Map;
for(let s of spreads)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 let k=3-i-j,p=red(s[i]|1<<21),q=red(s[j]|1<<22),r=red(s[k]|1<<23);
 if(p^q^r)throw Error("extension");
 let K=[p,q,r].sort((a,b)=>a-b).join(",");
 if(!ext.has(K))ext.set(K,{count:0,p,q});
 ext.get(K).count++;
}
let free=Array.from({length:24},(_,i)=>i).filter(i=>!basis[i]),sing=[],cosets=0;
for(let s=0;s<1<<free.length;s++){let m=0;for(let i=0;i<free.length;i++)if(s>>i&1)m|=1<<free[i];
 if(rows.every(l=>wt(m&l)%2===0)){cosets++;if(m&&wt(m)%4===0)sing.push(m)}
}
let possible=new Set;for(let a of sing)for(let b of sing)if(a!==b&&wt(a&b)%2===0)possible.add([a,b,a^b].sort((a,b)=>a-b).join(","));
if(cosets!==16||sing.length!==9||possible.size!==6||ext.size!==6||[...possible].some(x=>!ext.has(x)))throw Error("quotient");
function code(g){let a=new Set([0]);for(let x of g){let b=[...a];for(let y of b)a.add(x^y)}return a}
for(let {count,p,q} of ext.values()){
 if(count!==960)throw Error("multiplicity");
 let h={};for(let m of code([...rows,p,q]))h[wt(m)]=(h[wt(m)]||0)+1;
 if(JSON.stringify(h)!=='{"0":1,"8":759,"12":2576,"16":759,"24":1}')throw Error("weight");
}
console.log({subplanes:sub.size,spreads:spreads.length,cosets,singular:sing.length,extensions:ext.size,types:ht})
```

No assertion concerning the Monster, a global forbidden-value proof, or a general extremal Hamilton theorem is inferred. The actual geometric bridge isolates the correct labeled algebraic ports.
