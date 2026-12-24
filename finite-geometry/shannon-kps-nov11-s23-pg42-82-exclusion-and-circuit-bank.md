# KPS Nov11 S23: PG(4,2) has at most 81 odd planes; the five-circuit obstruction bank

[THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md) gives 71<=maximum<=82, and the [peer's previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/dc829a0152df494680be556e5f52870cad838143) excludes the all-type-A high-density configurations. Here an exact standalone local-geometry search excludes82 **without** requiring cyclic lines or any tournament sign equations beyond the already audited 8-plane classification. Separately the complete local minimal obstruction bank is 168 five-circuits. The result is finite-exact, not an assertion that81 is realizable.

## 1. A parity condition collapses the 82-point degree profiles

Dualize a selected odd primal plane in F2^5 to its annihilator line (2-space). Let L be the resulting set of dual lines in PG(4,2), V* identified with nonzero binary vectors 1..31. Each dual point x has degree d_x<=8, because the odd planes contained in its primal hyperplane form a PG(3,2) problem. Thus |L|<=82.

If exactly82, sum_x(8−d_x)=248−246=2. There are only two integer profiles: one degree6 and thirty degree8; or two degree7 and twenty-nine degree8. But XOR of the odd-degree points is zero: it equals the sum of all three vertices of every selected line, each sum zero. Two different degree7 points cannot sum to zero. Hence a unique exceptional point has degree6, all other points are saturated.

By GL(5,2) fix exceptional point 31. On each saturated star, the distinguished quotient PG(3,2) (15 directions in V*/<x>) has one of the two exact audited S23 types:
* A: eight directions outside a nonzero functional's kernel;
* B: seven nonzero kernel directions plus one distinguished exterior direction.

There are 15+120=135 local masks per saturated point. No constraint other than degree6 is imposed on the exceptional star. Adjacent star constraints need only agree on their unique common line. Any tournament must induce such a consistent bank, so proving the bank impossible **suffices**; no converse is assumed.

Fix a saturated point 1. The stabilizer of the two points 1 and31 induces the full GL(4,2) fixing the nonzero quotient direction of 31 in V*/<1>: every such quotient linear map lifts by choosing a complement containing31 and fixing1. It has five orbits of the saturated masks. Type A depends on whether that direction is outside or inside the kernel. For B, the direction is the distinguished exterior, a kernel point, or another exterior point. Transitivity in each follows by extending a basis of the kernel and the selected exterior vector; in the last case the difference of the two exterior vectors is a specified nonzero kernel vector. Thus five initial masks suffice.

## 2. Exact local CSP replay

Index the lines lexicographically by their increasing triples, and locally index the15 incident lines in that inherited order. With the deterministic representative choices in the following JS code, the initial masks are 24990,15969,24161,13515,27444 in order A1,Boff,Bsame,A0,Bkernel. Search nodes by branch: 31,393; 25,946; 25,758; 33,389; 25,162. Total **141,648**, no solutions in any branch. At a branch node, intersect each star domain with the common forced line bits. Reject any conflict or impossible degree6 at31. If every domain is singleton, the entire line bank is decided. Otherwise branch on a smallest non-singleton domain. Propagation weakens no necessary constraint; every consistent bank survives until a leaf. This finishes the finite certificate for maximum<=81.

```js
const n=31,L=[];
for(let x=1;x<=n;x++)for(let y=x+1;y<=n;y++){let z=x^y;if(z>y)L.push([x,y,z]);}
const S=Array.from({length:32},()=>[]);L.forEach((l,i)=>l.forEach(x=>S[x].push(i)));
function dot(a,b){let c=a&b,p=0;while(c){p^=1;c&=c-1;}return p;}
const D0=Array.from({length:32},(_,x)=>{
 if(!x||x===31)return [];
 let v=[];
 for(let a=1;a<=31;a++)if(!dot(a,x)){
  let m=0;
  for(let k=0;k<15;k++){let y=L[S[x][k]].find(i=>i!==x);if(dot(a,y))m|=1<<k;}
  v.push(m);
  for(let k=0;k<15;k++)if(m>>k&1)v.push((32767^m)|(1<<k));
 }return v;
});
const M=L.map((l,i)=>l.filter(x=>x!==31).map(x=>[x,1<<S[x].indexOf(i)]));
function prop(D){
 let change=true;
 while(change){
  change=false;
  const stat=D.map(a=>{if(!a.length)return [0,0];let A=32767,O=0;for(let m of a){A&=m;O|=m;}return[A,O];});
  for(let i=0;i<L.length;i++){
   let one=false,zero=false;
   for(let [x,b] of M[i]){if(stat[x][0]&b)one=true;if(!(stat[x][1]&b))zero=true;}
   if(one&&zero)return false;
   if(one||zero)for(let [x,b] of M[i]){
    let a=D[x],v=a.filter(m=>one?!!(m&b):!(m&b));
    if(!v.length)return false;if(v.length!==a.length){D[x]=v;change=true;}
   }
  }
  let lo=0,hi=0;
  for(let i of S[31]){const [x,b]=M[i][0];if(stat[x][0]&b)lo++;if(stat[x][1]&b)hi++;}
  if(lo>6||hi<6)return false;
 }return true;
}
let nodes=0,sol=0;
function rec(D){
 nodes++;if(!prop(D))return;
 let x=0,best=1000;
 for(let i=1;i<31;i++)if(D[i].length>1&&D[i].length<best){x=i;best=D[i].length;}
 if(!x){sol++;return;}
 for(let m of D[x]){let v=D.slice();v[x]=[m];rec(v);}
}
let k=S[1].findIndex(i=>L[i].includes(31)),reps=new Map;
for(let a=1;a<=31;a++)if(!dot(a,1)){
 let m=0;for(let j=0;j<15;j++){let y=L[S[1][j]].find(i=>i!==1);if(dot(a,y))m|=1<<j;}
 reps.set("A"+(m>>k&1),m);
 for(let j=0;j<15;j++)if(m>>j&1){let t=j===k?"same":(m>>k&1)?"off":"kernel";reps.set("B"+t,(32767^m)|(1<<j));}
}
for(let [key,m] of reps){let pre=nodes,D=D0.slice();D[1]=[m];rec(D);console.log(key,nodes-pre);}
if(sol||nodes!==141648)throw Error("bank");
```

This proof uses the source theorem's local saturated-star classification exactly as stated. For81 odd planes the total deficiency is5; odd-deficit points must XOR to zero, so they are either a dual line (three odd points) or a five-point zero-sum circuit, rather than arbitrary deficient sets. This is a direct filter for the next search, not an exclusion of81.

## 3. Full local minimum-obstruction bank

In PG(3,2), label its 15 planes by their nonzero normal vectors in F2^4. For every subset of the 15 planes, solve the binary linear equations that make all seven line complements in each selected plane odd. In the original arc gauge x_uv=1 iff v->u for u<v, each odd zero-sum 4-set gives the two independent equations asserting odd directed crossing parity for two of its three pairings, as in the archive. For the cyclic-line restriction, add the two equations forcing a directed cycle per projective line before any plane equations. In both cases, the **inclusion-minimal infeasible sets are exactly the 168 five-element subsets of dual points summing to zero**. Such a five-set is necessarily a rank-four circuit: a proper zero-sum triple would leave a zero-sum distinct pair; a four-set would leave one nonzero point. There are |GL(4,2)|/5! = 168. All smaller sets are feasible, and every larger infeasible set contains one of these circuits.

This is not a guessed characterization from the maximum size. Exact subset consistency and Boolean downward closure give it; all 32,768 subsets in each of the two regimes were checked. The maximal feasible sets have four GL(4,2) orbits, with representatives (normal vectors as integers):

    size8 A: {4,5,6,7,8,9,10,11}, orbit15
    size8 B: {1,2,3,4,5,6,7,8}, orbit120
    size7: {1,2,3,4,5,8,9}, orbit420
    size6: {1,2,4,6,8,9}, orbit280.

The last two are inclusion-maximal despite not saturating degree8, so a future 81-star solver should not restrict smaller stars to subsets of the 135 saturated ones.

For an additional exact distribution, if f(S)=2^(105-rank(S)) for consistent plane constraints (zero otherwise), the number of boards with *exactly* odd set S is g(S)=sum_{T⊇S}(-1)^(|T|-|S|) f(T). Under the cyclic-line constraint rank includes the 70 line equations. In this restricted 35-bit universe the total counts by actual odd-plane number 0..8 are

    4699455488, 9688596480, 10254827520, 6041190400, 2582200320, 817152000, 248299520, 25804800, 2211840.

Actual odd-set patterns by cardinality are 1, 15, 105, 455, 1365, 2835, 3220, 1260, 135 under cyclic lines and 1, 15, 105, 455, 1365, 2835, 3325, 1260, 135 without that restriction. Thus the feasible required-subset lists agree, while exact realized sets differ at six planes (105 additional patterns without cyclic lines). All counts are for labeled points of the fixed projective space, not quotient isomorphism classes.

A reproducible subset test: enumerate dual normals 1..15, primal plane P_x={v nonzero: dot(x,v)=0}; each sorted triple a<b<c in P with d=a xor b xor c >c in P gives its zero-sum quadruple. Append the two crossing equations for ab|cd and ac|bd. Use binary bitset Gaussian elimination, then enumerate infeasible masks whose every immediate proper subset is consistent, and compare to all size-five XOR-zero masks. The orbit classification uses the twelve transvections x→x+e_i x_j, i≠j, to flood the feasible maximal masks. The reported histograms follow by a fifteen-coordinate superset Möbius transform from the exact affine dimensions. These tests are exhaustive finite claims, not a rank formula in arbitrary dimension.

## Three historical lenses

* [Opus S71i Baer/Fano bridge](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd): a projective geometry count alone does not propagate forbidden values; the five-circuit obstruction here is a literal local binary consistency test.
* [Mac-mini S65 proof-engine catalog](https://github.com/eliottcassidy2000/math/commit/22e32dc5e5379b6507438486813a76bcdf22d235): a diagnostic obstruction must name the actual improvement edges, not a numerical resemblance. Here the shared line bits give exact cross-star comparisons.
* [Opus S409 switching parity anchor](https://github.com/eliottcassidy2000/math/commit/99fcd6500ee94f33ad738fdec130a98b24737a7c): named score parity determines an odd-order switching gauge. Here the dual odd-degree vector must sum to zero; a scalar deficiency budget was not sufficient.

The [peer's rank-four obstruction and recursive pullbacks](https://github.com/eliottcassidy2000/each-problem/commit/dc829a0152df494680be556e5f52870cad838143) already exclude the all-A high configurations. The new five-branch bank excludes *all* 82 cases independent of that earlier rank-four proof. Thus 71<=max<=81. Stronger upper bounds and exact maximum are still open; no Chan–Pak or Pollock closure.
