# Transfer 400: repeated-root swap fillings and an exact regular/distinct degree-three comparison

Source [KPS s42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-098-from-kind-pasteur-2026-03-08-kind-pasteur-s42-cone-from-t.md). The [unfiltered cone script](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_unfiltered_large.py) projects away forbidden faces and includes formally invalid cone paths, so rank surplus cannot imply legal filling. The [membership script](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_omega_membership.py) identifies the issue. There is an exact different construction for the actual regular convention, plus a precise comparison with the historical distinct-vertex convention.

## 1. Closed root prism fills all swap cycles integrally

Fix v, O=N^+(v), I=N^-(v). Let F_v be the bipartite graph of directed cross edges a→b with a∈O,b∈I (the CYCLIC cross graph, opposite to the transitive link cross graph of transfer 398). Each edge names the cyclic triangle v→a→b→v. A swap coefficient matrix M is supported on F_v and has zero row and column sums, i.e. the integral graph cycle lattice with all edges oriented O→I. Define
    z(M)=Σ M_ab (abv−vab).
The zero margins give ∂z=0 and cancel its forbidden one-edge faces.

In regular path homology (nonconsecutive repeated vertices permitted), the literal allowed 3-chain
    w(M)=Σ M_ab (v,a,b,v)
has full boundary abv−vbv+vav−vab per summand. The forbidden repeated two-paths cancel by the actual margins. Hence w(M)∈Ω3 and ∂w(M)=z(M), without least squares, omitted rows, extra vertices or assumptions on the tournament. This construction is not available in distinct-vertex homology. All swap cycles at all roots fill in the regular convention; this does not establish that they span all H2 or resolve the universal conjecture.

## 2. Exact split comparison, degree three

In a tournament the only allowed 3-paths with a repeated vertex are v,a,b,v, since a repetition at distance 1 needs a loop and distance 2 needs a digon. Any repeated forbidden two-face v,x,v in its boundary is generated only by such paths based at v; distinct paths cannot produce it. The requirement that these rows vanish is exactly the separate row/column conditions at root v. Once those hold the remaining boundary of the repeated part is z(M), entirely allowed. Thus the distinct and repeated parts of every regular Ω3 chain separately have allowable boundary:
    Ω3_regular = Ω3_distinct ⊕ ⊕_v Z1(F_v;Z)
as free abelian groups with explicit chain map in degree 3. The same statement over any field follows from the literal graph incidence kernel. Ω2 and its boundary are identical in both conventions, because loops and digons are absent. It follows naturally that
    H2_regular(T)=H2_distinct(T)/< [z(M_v)] : root v and M_v cycle >.
In particular the exact dimension gap in Ω3 is Σ_v (|E(F_v)|−|V_active(F_v)|+c_v), where c_v counts nonempty components. That sum is not automatically the dimension of the extra boundary image.

## 3. Exact global swap overlap

Let C be the set of directed cyclic triangles and Y the physical edge-by-C unsigned incidence matrix (equivalently cyclic-triangle boundary in the tournament arc basis, since all three arcs point around the triangle). The joint swap map from ⊕_v Z1(F_v) to Ω2 has kernel canonically identified with ker(Y), over Z and every coefficient field. For a given oriented cyclic triangle (a,b,c) the three rooted swaps are bca−abc, cab−bca, abc−cab; their sum is zero, and their only dependence is equal coefficients. Different triangles have disjoint ordered-two-path supports in this calculation. Thus a kernel element is one scalar per triangle, equal at all three roots. At each physical arc the row or column condition is exactly that the sum of incident cyclic-triangle scalars is zero, i.e. Y times the scalar vector is zero. Hence
    rank(extra boundary bank)=Σ_v cycle_rank(F_v)−|C|+rank(Y).
This is rank of the raw extra boundary space, not its increase modulo old boundaries. It demonstrates why the rootwise sum can overcount even in small examples. In the cyclic blowup C3[TT_a,TT_b,TT_c] (transitive children), each F_v is a complete bipartite graph on the other two shores. Kernel(Y) is the three-way coefficient tensor with all pair marginals zero; its free rank is (a−1)(b−1)(c−1), by eliminating a fixed final index in each axis. Total root dimensions are a(b−1)(c−1)+b(c−1)(a−1)+c(a−1)(b−1). At a=b=c=t the extra bank rank is (t−1)^2(2t+1), before quotienting by distinct boundaries.

## 4. Literal rectangle repair and a sufficient equality criterion

If a,a'∈O and b,b'∈I give a complete four-cycle in F_v, orient the first pair so a→a'. Put C(a,a',b)=(v,a,a',b)+(a,a',b,v). Then C(a,a',b)−C(a,a',b') has full boundary
    z_(a',b)−z_(a,b)−z_(a',b')+z_(a,b'),
where z_ab=abv−vab. The two non-swap internal faces cancel exactly, and no unsupported columns are used. All vertices in these individual 3paths are distinct. Thus the elementary alternating rectangle fills in the archived distinct convention. Whenever every F_v is chordal bipartite (every cycle of length at least 6 has a chord), its integral graph cycle lattice is generated by rectangles: split a fundamental simple cycle along a chord, iterating. Therefore H2_distinct→H2_regular is an integral isomorphism for that entire class. Conversely the possible degree-two difference is confined to images of chordless even cycles of length at least six in the F_v, though such cycles may still fill by other paths.

Exact replay: all labeled tournaments at orders 3–6. Fundamental cycle boundary checks yield total root ranks 0,0,120,21120 respectively. At order6, 19,200 root instances have nonzero rank, 15,120 boards have at least one, and maximal sum is 6. Global overlap ker(Y) is zero through order5; at order6 exactly 240 labeled boards have dimension one, and no larger dimension. These are precisely the labeled C3[TT2,TT2,TT2] boards (the family has 6!/3=240, and the tensor calculation gives one kernel). All 21,240 basis fillings verify signed forbidden cancellation; every board also checks the overlap dimension by integer bit rank over F2. The integral assertions follow from the explicit identities.

Archive lenses: [unfiltered cone](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_unfiltered_large.py), [omega membership](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/04-computation/beta2_omega_membership.py), [DT and cancellation status](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/01-canon/theorems/THM-102-beta2-proof-status.md). [Transfer 398's transitive-link holonomy](https://github.com/eliottcassidy2000/each-problem/commit/73d0a043c3126b509a9551e70d42b49cbb12ceb6) concerns the complementary cross board; the regular repeated-root filler sees the cyclic board instead. [Peer's four-rank deletion failure](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) similarly shows a change of path convention is not harmless in higher degree. Next: does every chordless six-cycle swap fill with distinct 3paths by a non-cone repair?

Replay 1:
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=b&1;A[j][i]=1-(b&1);b>>=1}return A}
function swaps(A,v){let n=A.length,E=[],adj=Array.from({length:n},()=>[]),p=Array.from({length:n},(_,i)=>i),find=i=>p[i]===i?i:find(p[i]);let C=[];for(let a=0;a<n;a++)if(A[v][a])for(let b=0;b<n;b++)if(A[b][v]&&A[a][b]){let i=E.length;E.push([a,b]);if(find(a)!==find(b)){p[find(a)]=find(b);adj[a].push([b,i]);adj[b].push([a,i])}else{let q=[[a,[]]],seen=new Set([a]),path;while(q.length){let [x,t]=q.shift();if(x===b){path=t;break}for(let [y,j] of adj[x])if(!seen.has(y)){seen.add(y);q.push([y,[...t,j]])}}C.push([[i,1],...path.map((j,k)=>[j,k%2?1:-1])])}}return {E,C}}
function check(A,v){let {E,C}=swaps(A,v),n=A.length;for(let c of C){let D=new Map;for(let [j,t] of c){let [a,b]=E[j],w=[v,a,b,v];for(let i=0;i<4;i++){let k=w.filter((_,h)=>h!==i).join(',');D.set(k,(D.get(k)||0)+(i%2?-t:t))}}for(let [s,x] of D)if(x){let [a,b,c]=s.split(',').map(Number);if(!A[a][b]||!A[b][c])throw Error("bad face");if(a!==v&&c!==v)throw Error("wrong support")}if([...D.values()].filter(x=>x).length!==2*c.length)throw Error("swap rank")};return C.length}
let tally=[];for(let n=3;n<=6;n++){let total=0,marked=0,max=0,boards=0;for(let b=0;b<2**(n*(n-1)/2);b++){let A=board(n,b),d=0;for(let v=0;v<n;v++){let k=check(A,v);d+=k;if(k)marked++}total+=d;if(d)boards++;max=Math.max(max,d)}tally.push({n,total,marked,max,boards})}text(tally);
```
Replay 2 (reuse definitions board, swaps from replay 1):
```js
function rank(rs){const P=new Map;for(let x of rs){while(x){let b=x&-x;if(P.has(b))x^=P.get(b);else{P.set(b,x);break}}}return P.size}
function test(A){let n=A.length,T=[],S=[],t=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(A[a][b]===A[b][c]&&A[b][c]===A[c][a]){T.push((1n<<BigInt(a*n+b))|(1n<<BigInt(a*n+c))|(1n<<BigInt(b*n+c)))}
for(let v=0;v<n;v++){let {E,C}=swaps(A,v);for(let r of C){let x=0n;for(let [j,_] of r){let [a,b]=E[j];x^=(1n<<BigInt((v*n+a)*n+b))|(1n<<BigInt((a*n+b)*n+v))}S.push(x)}}
let k=T.length-rank(T);if(rank(S)!==S.length-k)throw Error("overlap formula");return [S.length,k]}
let bins=[];for(let n=3;n<=6;n++){let max=0,nonzero=0;for(let b=0;b<2**(n*(n-1)/2);b++){let [s,k]=test(board(n,b));max=Math.max(max,k);if(k)nonzero++}bins.push({n,max,nonzero})}text(bins);
```
