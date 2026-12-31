# Two-port wall recognition by maximal good modules

2026-12-31. Extends the exact [switch/SCC criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605) and the [anchored module reduction](https://github.com/eliottcassidy2000/each-problem/commit/130068223ca32713fe6aeafe2f1efe52aa69f614). This is an all-order recognition theorem for the unmarked half-turn wall image, not a Lonely Runner theorem or an all-order forbidden-deck classification.

## Fixed root, good modules, and two ports

For a tournament T, switch the in-neighbors of any fixed root r, obtaining U with r a source. A module D of U-r means every outside vertex sees D in one uniform direction. Call D good if every SCC of U[D] is transitive in the original T.

**Rooted equivalence:** T is wall-realizable iff there is a good module D with T[V minus D] transitive. Empty D is allowed.

Necessity: take a witnessing switch B and rotate its ordered SCC list by switching the prefix before r's SCC. This moves the prefix to the end without changing any SCC's internal orientation. Normalize r to a source by switching its B-in-neighbors, all inside that first SCC. This yields U (a switch-equivalent tournament with r source is unique because the signs relative to r determine the switch). Therefore D, the complement of that SCC, is a module in U-r, its internal SCCs unchanged, and its complement originally transitive. No assumption that r was the original source of its block is necessary. Conversely switch U at exactly the vertices of V minus (D union {r}) which lose to D. Then V minus D dominates D, all the former SCCs are originally transitive, and the latter SCCs remain good. If D is empty, original T already transitive.

**Union lemma:** two intersecting good modules M,N have a good union. For nested modules this is immediate. Otherwise write A=M minus N, I=M intersection N, C=N minus M. Because each module is seen uniformly by each outside vertex, cross-arcs between these three pieces are all in the linear order A -> I -> C or its reverse: fix a in A and c in C; their arc forces the arcs from a to I and from I to c, and then all choices have the same direction by the module axioms. The union is a module; no SCC spans pieces. Each SCC is contained in an SCC of U[M] or U[N], hence originally transitive. Goodness is also inherited by any submodule, because an SCC on fewer vertices cannot join distinct original SCCs.

Consequently the maximal good modules partition U-r, and each anchor a belongs to a unique maximal good module G(a). Specifically let H(a,b) be the smallest module containing a,b, obtained by adding every outside vertex which sees the current set nonuniformly. Then

G(a) = {a} union union_{b: H(a,b) good} H(a,b).

Each hull in the union is good and contains a, so the union is good. Conversely every good module containing a,b contains their hull, which inherits goodness. Thus the formula gives exactly the maximal good module, without modular-decomposition machinery.

**Two-port theorem:** if T has a directed triangle r->a->b->r, it is wall-realizable iff at least one of T[V minus G(a)] and T[V minus G(b)] is transitive, computed with root r. A witness D must hit this triangle because its complement is transitive; r cannot be in D. Therefore D contains a or b; enlarge to that anchor's maximal good module, preserving the transitivity of the complement. The converse is the rooted equivalence. If T has no directed triangle, it is already transitive.

For fixed a, the pair hull H(a,b) is obtained by a queue starting at b, with a included. On processing p, add each still-outside v for which v->p and v->a have different truth values. This computes the hull because any outside distinguisher differs from its direction to a at one member. A dense scan costs O(n^2) per hull. Dense SCC and degree distinctness (transitivity) tests also cost O(n^2). Computing each of just two G's takes n-2 hulls, giving a deterministic O(n^3) algorithm, including finding a directed triangle. At rejection the two complements each have a named cyclic triple. Establishing maximality involves the pair hulls, so this does not yet bound the number of vertices needed for the rejection certificate.

Prime normalized case: if U-r is prime (at least three vertices and only singleton/full nonempty modules), the criterion reduces to deletion of one vertex from T making T transitive. In the prime case the only possible D are singleton, empty, or the whole remainder. The whole remainder is strongly connected: if a tournament of order >=3 is nonstrong, its SCCs are modules, and when all are singletons it is transitive with proper nontrivial interval modules. Thus D equal to the remainder requires T-r transitive. On the other hand every T with a transitive vertex-deletion card has a witness (choose r different from that deleted vertex and use the singleton module). This is not a prime-quotient reduction of the entire twelve-obstruction question.

## Marked extension: source/sink by one port

For specified r, require r to be the original source of its SCC in a witnessing switch. Let L be the set of original in-neighbors of r. If L is nonempty choose a in L; the exact criterion is L subset G(a) and T[V minus G(a)] transitive. A witnessing complement must contain every in-neighbor, so can be enlarged to G(a). Conversely the construction above retains r as original source on the whole complementary block, hence also on its SCC. If L is empty, the marked condition is automatic for any witness. Reverse in/out for the sink. This turns the marked anti-twin extension question into a single-port hull test, independently of the unmarked class count.

## Checks

All ordinary classes through n=7 were enumerated by exact orbit marking with least lex-pair masks, including n=2. Counts of realizable classes were 1,2,4,11,34,119 among 1,2,4,12,56,456. All 3,612 root choices agreed with full switch enumeration; 21,134 anchored maximal good module checks agreed with literal enumeration of every module, and the queued hull was checked against repeated-distinguishing closure. All 7,224 marked source/sink tests matched full marked switch enumeration. The proof is independent of these finite checks.

## Archive lenses

* [Tensor triangle parity rectangle](https://github.com/eliottcassidy2000/math/blob/0420aeeb4bd1f2af6c767250f196a86018cff013/research/erdos600_triangle_parity_kernel_tensor_split_20261214.md): common anchor makes pair discrepancies close globally.
* [Reverse packet matching](https://github.com/eliottcassidy2000/math/blob/e0fd6b907640a40f69a58554ed16b7ccc2c5a016/research/erdos600_reverse_packet_matching_and_cut_separation_20261214.md): preserve the named ports before cutting.
* [Polar cap-one local peeling](https://github.com/eliottcassidy2000/math/blob/2392439c7009d61cef262ba625091b10c2badd54/research/erdos600_polar_triangle_peeling_exact_50_and_six_seeds_20261214.md): a local closure can certify much more than an unmarked count.

## Exact JavaScript replay (small-order bitsets only)

```js

const bit=(i)=>1<<i, pop=x=>{let k=0;while(x){x&=x-1;k++}return k}, at=x=>31-Math.clz32(x&-x);
function arr(mask,A){let x=[];for(let i=0;i<A.length;i++)if(mask&bit(i))x.push(i);return x}
function rows(n,m){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if((m>>k)&1)A[i]|=bit(j);else A[j]|=bit(i);return A}
function switchT(A,s){let full=(1<<A.length)-1;return A.map((a,i)=>a^((s&bit(i))?full^s:s))}
function scc(A,S){let R=A.map((x,i)=>(x|bit(i))&S),ids=arr(S,A);for(let k of ids)for(let i of ids)if(R[i]&bit(k))R[i]|=R[k];let C=[];for(let i of ids)if(S&bit(i)){let M=0;for(let j of ids)if((R[i]&bit(j))&&(R[j]&bit(i)))M|=bit(j);S^=M;C.push(M)}return C.sort((x,y)=>A[at(x)]&y?-1:1)}
function trans(A,S){let used=0;for(let i of arr(S,A)){let b=bit(pop(A[i]&S));if(used&b)return false;used|=b}return true}
function brute(A){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++)if(scc(switchT(A,s),F).every(x=>trans(A,x)))return true;return false}
function moduleHull(A,S,i,j){let M=bit(i)|bit(j),old=0;while(old!==M){old=M;for(let v of arr(S^M,A)){let k=A[v]&M;if(k&&k!==M)M|=bit(v)}}return M}
function mods(A,S){if(!S)return [0];if(pop(S)===1)return [S];let C=scc(A,S);if(C.length>1){let out=C.flatMap(c=>mods(A,c));for(let i=0;i<C.length;i++){let m=C[i];for(let j=i+1;j<C.length;j++){m|=C[j];out.push(m)}}return out}
let ids=arr(S,A),roots=ids.slice();function find(i){while(roots[i]!==i)i=roots[i];return i}
// DSU on positions, not vertex names
roots=ids.map((_,i)=>i);for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)if(moduleHull(A,S,ids[a],ids[b])!==S)roots[find(a)]=find(b);
let D=new Map();for(let a=0;a<ids.length;a++){let r=find(a);D.set(r,(D.get(r)||0)|bit(ids[a]))}
if(D.size===1)throw Error("strong decomposition failed");
return [S,...[...D.values()].flatMap(c=>mods(A,c))];
}
function rooted(A,r){let F=(1<<A.length)-1,S=F^bit(r),U=switchT(A,S^A[r]);let M=mods(U,S);return [0,...M].some(x=>trans(A,F^x)&&scc(U,x).every(c=>trans(A,c)))}
function bruteMods(A,S){let M=[];for(let x=S;;x=(x-1)&S){if(x&&arr(S^x,A).every(v=>!(A[v]&x)||(A[v]&x)===x))M.push(x);if(!x)break}return M.sort((a,b)=>a-b)}
function perms(n){let p=[];function f(x,used){if(x.length===n){p.push(x);return}for(let i=0;i<n;i++)if(!(used&bit(i)))f([...x,i],used|bit(i))}f([],0);return p}
function orbitReps(n){let N=1<<(n*(n-1)/2),seen=new Uint8Array(N),ret=[],P=perms(n);for(let m=0;m<N;m++)if(!seen[m]){ret.push(m);let A=rows(n,m);for(let p of P){let v=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]&bit(p[j]))v|=bit(k);seen[v]=1}}return ret}

function maxgood(A,U,S,a){let M=bit(a);for(let b of arr(S,U))if(b!==a){let H=moduleHull(U,S,a,b);if(scc(U,H).every(c=>trans(A,c)))M|=H}return M}
function triangle(A,F){for(let a of arr(F,A))for(let b of arr(A[a]&F,A))for(let c of arr(A[b]&F,A))if(A[c]&bit(a))return [a,b,c];return null}
function twoPort(A){let F=(1<<A.length)-1,t=triangle(A,F);if(!t)return true;let [r,a,b]=t,S=F^bit(r),U=switchT(A,S^A[r]);return [a,b].some(v=>trans(A,F^maxgood(A,U,S,v)))}

function hullQueue(A,S,a,b){let M=bit(a)|bit(b),Q=[b];for(let j=0;j<Q.length;j++)for(let v of arr(S^M,A))if(!!(A[v]&bit(a))!==!!(A[v]&bit(Q[j]))){M|=bit(v);Q.push(v)}return M}
let out=[];
for(let n=2;n<=7;n++){let masks=orbitReps(n),yes=0,checks=0,roots=0;for(let m of masks){let A=rows(n,m),b=brute(A);if(twoPort(A)!==b)throw Error("twoport "+n+" "+m);if(b)yes++;let F=(1<<n)-1;for(let r=0;r<n;r++){let S=F^bit(r),U=switchT(A,S^A[r]);let all=bruteMods(U,S);let good=all.filter(x=>scc(U,x).every(c=>trans(A,c)));if(rooted(A,r)!==b)throw Error("rooted");roots++;for(let a of arr(S,A)){let ref=good.filter(x=>x&bit(a)).reduce((x,y)=>x|y,0);if(maxgood(A,U,S,a)!==ref)throw Error("maxgood");for(let b of arr(S,A))if(b!==a&&hullQueue(U,S,a,b)!==moduleHull(U,S,a,b))throw Error("hull");checks++}}}out.push({n,classes:masks.length,yes,roots,checks})}
console.log(JSON.stringify(out));

function markBrute(A,r,src){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++){let C=scc(switchT(A,s),F);if(!C.every(c=>trans(A,c)))continue;let B=C.find(c=>c&bit(r));let k=pop(A[r]&B);if(k===(src?pop(B)-1:0))return true}return false}
function markFast(A,r,src){let F=(1<<A.length)-1,S=F^bit(r),U=switchT(A,S^A[r]),bad=src?S^A[r]:A[r];if(!bad)return rooted(A,r);let M=maxgood(A,U,S,at(bad));return (M&bad)===bad&&trans(A,F^M)}

let cases=0;for(let n=2;n<=7;n++)for(let m of orbitReps(n)){let A=rows(n,m);for(let r=0;r<n;r++)for(let src of [true,false]){if(markFast(A,r,src)!==markBrute(A,r,src))throw Error("mark");cases++}}console.log(cases);
```
