# Historical S208: disprove the Steiner-Hamilton maximizer conjecture at order nine

[Archived S208 closeout](https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7), [actual calculation](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/04-computation/steiner_deep_s208.py) and [its output](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/05-knowledge/results/steiner_deep_s208.out) were read. The archive tests just one orientation of STS(9), H=3159, and reports that the claim fails, but one sample does not refute existence of an H-maximizing orientation. Here the existential claim is closed with a complete finite proof: **every STS(9) orientation has H≤3333, while a named regular tournament has H=3357.** No assertion of a new global Hamilton-extremum theorem is needed.

## Why the 4096 labeled orientations suffice

Every STS on nine sites is the affine plane of order three. An elementary proof: fix a block B. There are nine blocks containing exactly one of its sites (each site has three other blocks), and each outside site is in precisely three such blocks, using its three pairs with B. Its fourth block avoids B. Therefore the two blocks avoiding B partition its six other vertices. This gives a unique parallel class through every block, four classes in total. Two parallel classes are a 3×3 grid; lines of a third class give a Latin square of order three. Relabel rows, columns and symbols to make that square x+y mod3 (the reduced order-three Latin square is unique, by inspection of its 2×2 corner). The fourth class must consist of transversal permutation graphs y=f(x) with x+y distinct. All six permutations of F3 are affine x↦±x+c; only the three with slope +1 qualify. Hence the remaining class is x−y=c, proving uniqueness.

Enumerate points x,y∈F3, name 3x+y. For each of directions (1,0),(0,1),(1,1),(1,2), orient each of its three line triples independently by the fixed direction or its reverse. Because every pair is in exactly one block this is a tournament, and every STS orientation is one of the 2^12 masks up to relabeling. DP(S,v)=Σ_(u∈S\\{v},u→v) DP(S\\{v},u) counts Hamilton paths exactly. The complete inventory is

|H|labeled line signs|
|--:|--:|
|3159|64|
|3243|288|
|3255|576|
|3275|864|
|3281|864|
|3299|864|
|3303|288|
|3333|288|

For comparison the out-neighbor masks [114,216,323,165,108,390,424,277,27] form a regular tournament on the same nine names, with H=3357 by the same DP. Thus the specific archived STS-maximizer conjecture is false without using the external OEIS maximum.

## Marks and forgotten decompositions

The affine group has exactly 432 maps (9 translations ×48 invertible linear maps). Apply each to all named lines and its cyclic orientation. The marked STS orbit census is

|representative|orbit size|H|converse equivalent as marked design?|cyclic STS decompositions of underlying tournament|
|--:|--:|--:|:--:|--:|
|0|16|3159|yes|12|
|1|144|3255|yes|4|
|8|48|3159|yes|12|
|9|432|3255|yes|4|
|11|432|3299|yes|2|
|73|432|3299|yes|2|
|74|432|3275|no|2|
|75|432|3275|no|2|
|91|144|3303|yes|2|
|93|144|3333|no|2|
|94|144|3333|no|2|
|585|144|3303|yes|2|
|586|432|3281|no|2|
|587|432|3281|no|2|
|593|144|3243|no|2|
|595|144|3243|no|2|

Thus 16 marked orbits, with 8 not self-converse under the marked-design group. The two highest-H orbits of size 144 each are converse-paired marked designs (not a claim about full unmarked automorphisms). Every oriented STS board here has at least two cyclic STS decompositions in its actual tournament, and the H=3159 classes each have 12. The H=3357 comparison has none: exact cover by cyclic triangles takes just eleven branches including the root. Each step chooses an uncovered edge having the fewest compatible cyclic triples, adds one of those triples and recurses, counting every edge partition exactly once.

The archive's c3=n(n−1)/6 claim is false: that is the number of chosen blocks, not all directed triangles. Every such board is regular (each point wins once and loses once within every incident block); hence c3=binom(n,3)−n binom((n−1)/2,2)=n(n²−1)/24, 14 at n=7 and 30 at n=9. Every score is fixed, so the score sequence cannot decode line signs; the Fano weight-three vectors belong to the Hamming code, whereas the dual simplex code has weight four. The Steiner quasigroup's third-element operation remains commutative even after recording orientation separately. These distinctions correct the specific archive claims without dismissing the legitimate incidence-sign correspondence.

## Replays

```js

function ag(){
 const n=9,dirs=[[1,0],[0,1],[1,1],[1,2]],lines=[];
 for(const [dx,dy] of dirs){let seen=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let L=[i,3*((Math.floor(i/3)+dx)%3)+(i%3+dy)%3,3*((Math.floor(i/3)+2*dx)%3)+(i%3+2*dy)%3];lines.push(L);for(let j of L)seen|=1<<j}}
 function h(A){let N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(D[S*n+i]){let z=A[i]&~S;while(z){let b=z&-z;z^=b;D[(S|b)*n+31-Math.clz32(b)]+=D[S*n+i]}}let ans=0;for(let i=0;i<n;i++)ans+=D[(N-1)*n+i];return ans}
 let hist={},by={},wit={},tri={};
 for(let z=0;z<4096;z++){let A=Array(n).fill(0);lines.forEach(([a,b,c],i)=>{if(z>>i&1)[b,c]=[c,b];A[a]|=1<<b;A[b]|=1<<c;A[c]|=1<<a});let H=h(A),t=0;for(let i=0;i<4;i++){let u=z>>(3*i)&7;if(u!==0&&u!==7)t++}
 hist[H]=(hist[H]||0)+1;let k=t+":"+H;by[k]=(by[k]||0)+1;wit[H]??={z,A,t};
 }
 return {lines,hist,by,wit}
}

const R=ag();console.log(R);
function covers(A){let n=A.length,edges=[],idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=edges.length;edges.push([i,j])}let C=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if((A[i]>>j&1)&&(A[j]>>k&1)&&(A[k]>>i&1)||(A[i]>>k&1)&&(A[k]>>j&1)&&(A[j]>>i&1))C.push({L:[i,j,k],m:(1n<<BigInt(idx[i][j]))|(1n<<BigInt(idx[i][k]))|(1n<<BigInt(idx[j][k]))})}const full=(1n<<BigInt(edges.length))-1n;let nodes=0,sol=0;function rec(M){nodes++;if(M===full){sol++;return}let best=null;for(let k=0;k<edges.length;k++)if(!(M>>BigInt(k)&1n)){let b=C.filter(x=>(x.m>>BigInt(k)&1n)&&!(x.m&M));if(!best||b.length<best.length)best=b;if(!best.length)break}for(let x of best)rec(M|x.m)}rec(0n);return{tri:C.length,nodes,sol,min:Math.min(...edges.map((_,j)=>C.filter(x=>x.m>>BigInt(j)&1n).length))}}
function board(z){let A=Array(9).fill(0);R.lines.forEach(([a,b,c],i)=>{if(z>>i&1)[b,c]=[c,b];A[a]|=1<<b;A[b]|=1<<c;A[c]|=1<<a});return A}
function ham(A){let D=new Int32Array(512*9);for(let i=0;i<9;i++)D[(1<<i)*9+i]=1;for(let S=1;S<512;S++)for(let i=0;i<9;i++)if(D[S*9+i]){let z=A[i]&~S;while(z){let b=z&-z;z^=b;D[(S|b)*9+31-Math.clz32(b)]+=D[S*9+i]}}return D.slice(511*9).reduce((a,b)=>a+b,0)}
const L=R.lines,trans=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){if((a*d-b*c)%3===0)continue;for(let e=0;e<3;e++)for(let f=0;f<3;f++){
 let map=Array.from({length:9},(_,i)=>3*((a*Math.floor(i/3)+b*(i%3)+e)%3)+(c*Math.floor(i/3)+d*(i%3)+f)%3),perm=[],xor=0;
 for(let j=0;j<12;j++){let W=L[j].map(i=>map[i]),t=L.findIndex(x=>x.every(y=>W.includes(y)));perm.push(t);let V=L[t],i0=V.indexOf(W[0]);if(V[(i0+1)%3]!==W[1])xor|=1<<t}trans.push([perm,xor]);
}}
let seen=new Uint8Array(4096),orbs=[];
for(let z=0;z<4096;z++)if(!seen[z]){let orb=new Set();for(const [p,x] of trans){let y=x;for(let j=0;j<12;j++)if(z>>j&1)y^=1<<p[j];orb.add(y);seen[y]=1}orbs.push({z,size:orb.size,H:ham(board(z)),SC:orb.has(z^4095),...covers(board(z))})}
const ex=[114,216,323,165,108,390,424,277,27];
if(ham(ex)!==3357||covers(ex).sol!==0||Object.keys(R.hist).map(Number).reduce((a,b)=>Math.max(a,b),0)!==3333||orbs.length!==16)throw Error("certificate");
console.log(orbs,ham(ex),covers(ex));
```

Archive lenses: [31-site Steiner completion](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/research/tournament-31-three-mersenne-leaves-exact-steiner-completion.md) chooses a named uncovered edge for branching; [Paley octad switching metric](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/research/shannon-paley7-octad-switching-metric-and-two-affine-cubes.md) retains the distinction between marked and unmarked symmetry; [Fano gauge Hamming coset](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md) shows the actual gauge-incidence map rather than a generic score decoder. This result connects to the recent strong missing-C4 common-path proof by distinguishing a single literal chart from the class-level information. It settles S208's conjecture, not Moore-57 or Chan–Pak.
