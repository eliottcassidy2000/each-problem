# Prescribed total tie order: independent audit and single-port recognizer

Actual [Lagrange proof and mask bank](https://github.com/eliottcassidy2000/each-problem/commit/6b25259260da35c7ec69aed71fa0f39d931534f9) reviewed, 2026-12-31. The free-order proof, and the [certifying free-order theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d1a287231a21e8fe28a77a89cbfc820ab4575568), do not imply the ordered statement by themselves. Here labels 0,...,n-1 are totally ordered, and the original arc between any tied pair must be forward in that order.

## New single-port criterion

For ANY vertex r, normalize to a source U by switching the in-neighbors of r. For a module D of U-r call it *ordered-good* iff each SCC of U[D] has only forward original arcs. The rooted equivalence is existence of an ordered-good D whose original complement has only forward arcs. The proof is the same as the free-order arbitrary-root argument (rotate the witnessing SCC order to put r's SCC first, normalize r inside this block; conversely switch the complement vertices losing uniformly to D). The condition on the original SCCs is simply strengthened from transitivity to the specified order.

Intersection union lemma still holds: two overlapping modules have ordered three-part quotient, so SCCs of their union lie in one piece. Ordered goodness is hereditary under restriction; their union is ordered-good. Thus for fixed a in U-r the unique maximal ordered-good module G(a) is the union of the good pair hulls cl(a,b) plus a, exactly as in the [free two-port proof](https://github.com/eliottcassidy2000/each-problem/commit/0c0325b583b6f827feb5ffaa5ba753075af66256).

Choose ANY original backward pair a->r with a>r. Every successful outside module must include a, because r is excluded and the complement cannot contain the backward arc. Therefore *one port suffices*: normalize at r and test whether T[V minus G(a)] has any backward arc. If no original backward arc exists T is already ordered-transitive. Each queued hull and ordered SCC test costs O(n²), thus deterministic O(n³). The diamond explicit candidates from Lagrange's proof give even O(n²); the new one-port theorem is independent of finding a diamond and retains the marked edge directly. It also identifies the unique inclusion-minimal feasible root block for this chosen root if accepted.

## Audit of seven-site analytic cutoff

The source's free-order rejection case follows from the twelve-card theorem. Otherwise take any free witness and an original backward pair in one of its nonsingleton SCCs; if none it succeeds in prescribed order. The two-nontrivial-component localization is sound: find a strong set of <=4 containing the backward pair by shortest return, because a longer shortest return contains a switch-invariant diamond on its first five vertices, impossible within an originally transitive SCC. Every vertex of that set lies in a directed triangle; all its triangles cover the set and overlap. Any such triangle P and a triangle Q from another SCC have the literal transversal diamond relations. If P has split colors 2+1, every q in Q must join the majority, then the diamond of Q with a majority vertex has four same-color sites, contradiction. Thus the backward pair is forced together in <=7 physical sites.

In the single nonsingleton SCC case the equal-bit runs of the original transitive SCC reduce to odd k after merging the first and last run if necessary. The merged run remains a U-transitive part, ordered last portion before first; its original T remains transitive. For clarity in the alternating cyclic run quotient, with the given orientation convention the arrow follows the EVEN forward distance, equivalently the reverse of an odd forward distance (the manuscript's line saying odd can be read as the reversed convention). The needed consequence is identical: any three cyclically consecutive chosen run representatives with odd gaps form a directed triangle, because the two successive gaps have odd length and the two-gap distance is even. For any two distinct designated runs, one directed distance is odd and the other even; split into three odd pieces and two odd pieces, or one and four when the odd distance is one. This genuinely selects five cyclic odd gaps retaining both endpoints. With both endpoints in one run, duplicate its representative. The cyclic five parity equations for monochromatic relation to the outside anchor force e_i=e_(i+3) and hence all bits equal; parity three forbids all ones. The five are forced together, and replacing the representative by the second endpoint forces that endpoint to join the shared color. At most seven sites.

For k=3, the four parts (three cyclic runs and transitive tail) give a diamond for every transversal. A successful witness must color three of its sites together. Keeping the other two majority representatives and outsider fixed forces every replacement in a majority part to join that same color: otherwise the new transversal has 2+2 or 2+1+1, neither permitted. Thus three whole parts tie. Conversely select a part to omit when the union of the other three is backward-error free. In U the omitted part is transitive and sees each other part uniformly. Switch exactly those other parts losing to it to make the omitted part last. The union of the three parts then has no original backward arc regardless of its SCC split, and the omitted part has only singleton SCCs. This proves the iff, not just necessity. Empty intersection of supports of all error pairs (subsets of the four parts of size <=2) is evidenced by disjoint supports, or by the edges of a triangle if pairwise intersecting. Retain the named error pairs and one representative of missing parts: at most six/seven sites, respectively. The forced-error argument applies to this restricted board. This completes the analytic <=7 proof.

## Independent finite end

All hereditary candidates of orders 3...7 were evaluated by both the single-port ordered-good test and literal switch test with the original backward arcs retained. No difference in 75,313 comparisons. Accepted counts and all minimal masks match the original exactly:

```
[{"n":3,"tested":8,"V":8,"bad":[]},{"n":4,"tested":64,"V":54,"bad":[2,5,9,14,16,28,35,36,40,49]},{"n":5,"tested":534,"V":494,"bad":[111,119,223,303,335,367,371,373,375,382,438,443,470,487,494,498,502,509,635,719,742,755,766,831,846,861,871,874,876,878,886,934,941,949,954,983,988,996,998,1003]},{"n":6,"tested":5485,"V":5402,"bad":[7855,8047,10231,11253,11259,12895,13055,13151,13919,14175,14975,15103,15295,16107,16125,19647,19839,21993,21995,22013,22509,22523,23487,23519,23535,23543,24055,24057,24061,24222,24255,24311,24447,24553,24557,24566,26047,28407,28466,28471,28474,28530,28538,28595,28599,28605,29407,29567,30185,30187,30335,30591,30622,30655,30694,30711,30713,30715,31189,31195,31327,31455,31677,31678,31716,31733,31739,31997,32093,32445,32471,32474,32501,32507,32566,32571,32620,32627,32635,32637,32685,32690,32694]},{"n":7,"tested":69222,"V":69222,"bad":[]}]
```

No size-seven minimal obstruction survives, so the bound is six and the 133-card ordered basis is complete and sharp. This is an independent JavaScript implementation, not a rerun of the source's C++.

## Constructive consequence

The analytic localization above can find a <=7-site failed card by dense scans, shortest paths, and the named support tests. Constant-size restriction then finds one of the 133 masks of size <=6. The diamond candidates give a quadratic positive check, and the analytic extraction is quadratic (free obstruction extraction is the earlier certifying theorem). For a positive witness, use its ordered SCCs as folded positions j/(2k), hemisphere bits from the switch, keeping the GIVEN tie order. In contrast to the free-order construction, label 0 is automatically an original source in its tied component. Rotate its phase to zero, lift the distinct speeds by multiples of denominator 2k, and divide by gcd. This gives a literal integer speed certificate including stationary label 0, remaining speeds positive and distinct, max speed <(n+1)^2/2 and reduced time denominator <=2n, by the earlier k+M-1<=n argument. It certifies freely chosen speeds, not a prescribed clock.

## Replay (small bitsets)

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

function ordergood(A,S){for(let i of arr(S,A))if(A[i]&S&(bit(i)-1))return false;return true}
function ordBrute(A){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++)if(scc(switchT(A,s),F).every(x=>ordergood(A,x)))return true;return false}
function ordFast(A){let F=(1<<A.length)-1,r=-1,a=-1;for(let i=0;i<A.length;i++)if(A[i]&(bit(i)-1)){a=i;r=at(A[i]&(bit(i)-1));break}if(r<0)return true;let S=F^bit(r),U=switchT(A,S^A[r]),M=bit(a);for(let b of arr(S,A))if(b!==a){let H=moduleHull(U,S,a,b);if(scc(U,H).every(c=>ordergood(A,c)))M|=H}return ordergood(A,F^M)}
function delMask(A,r){let ids=arr(((1<<A.length)-1)^bit(r),A),m=0,k=0;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++,k++)if(A[ids[i]]&bit(ids[j]))m|=bit(k);return m}
let prev=null,out=[];for(let n=3;n<=7;n++){let N=1<<(n*(n-1)/2),ok=new Uint8Array(N),bad=[],tested=0,V=0;for(let m=0;m<N;m++){let A=rows(n,m);if(prev&&A.some((_,r)=>!prev[delMask(A,r)]))continue;tested++;let f=ordFast(A),b=ordBrute(A);if(f!==b)throw Error("ordered"+n+" "+m);if(f){ok[m]=1;V++}else bad.push(m)}out.push({n,tested,V,bad});prev=ok}return out;

```

Three archive connections: [named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [the single-core signature register](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md), and [physical page-partner transport](https://github.com/eliottcassidy2000/math/blob/b45b1f749b360a9bb963d090e3b4429a8b1531c9/research/erdos600_degree_eight_order_twenty_contact_certificate_20261214.md). They reinforce the difference between a free class and an inherited order. No fixed-speed/LRC proof.
