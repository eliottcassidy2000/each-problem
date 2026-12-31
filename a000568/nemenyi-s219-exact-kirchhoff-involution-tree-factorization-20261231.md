# S219: exact Kirchhoff counts and involution spectral tree factorization

The archived [S219 computation and output](https://github.com/eliottcassidy2000/math/commit/49f6a0f928b75e5b1342646091aa92647a4968e2) used a float64 determinant followed by rounding for spanning trees and overflowed at n=7. It also recorded a 5-color test timeout. We replace the floating calculation by exact integer arithmetic and separate upper/lower coloring certificates from timeouts.

## Exact spanning-tree counts for the simple converse-merged graph

Reconstruct the graphs by [complete canonical augmentation](https://github.com/eliottcassidy2000/each-problem/commit/1238dceef11d66aa0d24a564b3798caeb30cd125). Form the integer Laplacian, delete one row and column, and use Bareiss fraction-free elimination. There is no pivot failure: a cofactor of the Laplacian of a connected graph is positive definite (the ordinary flip graph is connected as a quotient of the arc cube; its converse quotient is connected). Every division is checked to be exact.

- n=3: `1`
- n=4: `3`
- n=5: `32159`
- n=6: `1842533057725243267210499481`
- n=7: `182517848568774442073617094894683648953645057802503260430254296334278558252628575720548671208407135882769302704046148832407346618865852963292130425946539753586780662982728070953129814238465202597975987885317513406331509431359760257168879069917289812195686699815661428750345291214754329035266188917202659716086`

At n=6 the archived floating value was 1842533057725232607366479872, too low by 10659844019609. At n=7 the exact count has 309 decimal digits (rather than overflow).

## All-order weighted converse factorization

Let G be any connected ordinary graph with a vertex involution s preserving adjacency. Let Q be the weighted orbit graph: between distinct orbits i,j the weight w_ij is the number of original edges connecting them, and d_i is the size of orbit i (1 or 2). Let q be the number of two-vertex orbits. Internal mate edges are not edges in Q. For each two-vertex orbit choose a representative u. Define the integral q by q anti-block C by

C_uu=deg_G(u)+1_{u~s(u)},
C_uv=1_{u~s(v)}-1_{u~v} (u!=v).

Then the exact identity is
**tau(G)=tau(Q) det(C)/2^q.**

Proof: the ordinary real Laplacian commutes with s. Use the orthonormal basis (e_u+e_s(u))/sqrt(2) for two-point invariant vectors, e_u for fixed points, and (e_u-e_s(u))/sqrt(2) for anti-invariant vectors. The anti-block is exactly C, and is positive definite because the only kernel of the connected Laplacian is constant. The invariant block is D^(-1/2)L_Q D^(-1/2), D=diag(d_i). Its unit null vector is sqrt(d_i)/sqrt(|V(G)|). Its i-th principal cofactor equals tau(Q)/prod_{j!=i}d_j by the weighted matrix-tree theorem; equivalently the cofactor equals its pseudodeterminant times d_i/|V(G)| by orthogonal spectral decomposition. So its pseudodeterminant is |V(G)|tau(Q)/prod_j d_j. Multiply by det(C) and divide by |V(G)| by the ordinary matrix-tree theorem. This proves the identity. A change of representatives only conjugates C by a diagonal sign matrix, preserving its determinant.

This is NOT a factorization using the *simple* quotient unless its weights are actually retained. The 1,2,4 edge-fiber weights in [S218](https://github.com/eliottcassidy2000/each-problem/commit/75f5b2cede5cf2cb2ad7d9f159553657d2ccdb49) must be paid. Internal mate edges affect C but not Q.

Direct original Laplacian check and weighted quotient factorization agree at n<=6:
- n=3, q=0, tau(Q)=1, det C=1, tau(G)=1
- n=4, q=1, tau(Q)=8, det C=2, tau(G)=8
- n=5, q=2, tau(Q)=469536, det C=20, tau(G)=2347680
- n=6, q=22, tau(Q)=3415906226699616896883859519279464448, det C=4330546438609055406776, tau(G)=3526864181675081874174169917584190129799277843904512
At n=7, q=184, the two separate determinant factors and their integer combination give:
- weighted tau(Q): 2395379632835790922363258171190017510959691314107205792028642779283322616413512440531485665732888509062813891241754480892784843750470233117290194807263381898500198758293268965693208788739760287971515569764630030310462568945589291213500509144301456428086631478710990456554353147409223669078810603647376412586154244821479533095709347559777516739863004123827268998100385212549990187008
- det C: 517309030288511037071680587197843846083680425067012010190598223939887957011271993450888108907096507174745206058502397026820524527686785424787351689525564411662192837319536196178975438913101060005536171817739576408947212922388480
- ordinary tau(G): 50536505734911823025632272326995994231293283258699479808266539085392565635908193748629870645225632856824808304422593847309539726859756107643599287777566046646561462965620904624276656500563366507893315585039025383389980037927312400828049976464640297739538641631985792748809343834752156180025285859862504147008667374829126883355263107101934900106807428161753660566360818942581477085566707131995132868005988160954825770719018024042109339696777791719297788180370756398027704868629144954696283763044183819899784396263920642854307669034365146644351522428682240

The last ordinary count is obtained from the proved factorization, not a second direct determinant computation. The factorization divides exactly by 2^184. The simple quotient tree count given above is independently computed, not recoverable from the weighted determinant alone.

## Coloring scope and explicit certificate

An independent DSatur search with color-symmetry pruning gives a six-coloring of the 272-vertex order-seven merged graph; verified all 4,246 directed adjacency reads. Exhaustive four-color search returns false after 1,518 search nodes. Therefore chi is in {5,6}. Thirty bounded tabu searches for 5 colors found no certificate (best 10 conflicts); this proves nothing about 5-colorability. The archived 5-color timeout remains unresolved. Maximum clique size 4 independently verified by full recursive complete-clique search with the |C|+|remaining| bound. Thus clique number cannot substitute for chromatic number at this order.

The six-coloring is a literal map from the canonical key of one representative in each converse orbit to a color in 0..5. Keys use S217's high-first upper-triangle encoding.
```json
[[0,3],[1064960,2],[524800,0],[262176,5],[131076,1],[65537,0],[16896,4],[147968,1],[147972,2],[213504,0],[82433,1],[213505,3],[180740,0],[8224,2],[524832,1],[1069568,3],[1073408,5],[1585696,0],[73760,0],[1135104,5],[594432,2],[73761,5],[1135105,0],[594433,1],[106528,3],[4100,4],[524548,3],[1073412,1],[270384,2],[659972,3],[264224,3],[401460,0],[36868,2],[561668,0],[303152,3],[296992,1],[524417,4],[1073281,2],[264225,4],[135174,5],[659974,4],[329761,3],[132100,5],[1102340,1],[328736,2],[200711,0],[544,4],[66080,2],[66081,1],[2592,0],[1073312,5],[541604,3],[1204788,1],[35360,3],[559648,2],[574372,2],[1073313,0],[68129,0],[592417,2],[67104,0],[1100320,3],[100897,3],[1073376,1],[401432,0],[1063012,1],[790868,2],[788705,3],[1095780,0],[524836,5],[524960,0],[525072,1],[8228,3],[262180,2],[1069572,5],[266256,1],[266276,5],[395280,4],[40996,0],[299024,2],[172048,2],[17056,1],[1058848,4],[1069584,4],[1073712,4],[532900,5],[1331364,1],[49824,4],[1102352,2],[1106480,3],[565668,0],[17168,4],[1060880,0],[1067552,0],[1073424,1],[533300,2],[1331344,3],[49936,2],[394256,5],[1106192,3],[566068,1],[24996,0],[1073572,3],[57764,1],[787876,4],[1069124,1],[1073252,4],[525984,2],[526096,5],[1134855,4],[659991,1],[592481,1],[592649,4],[1066656,4],[1067784,0],[1073508,0],[395272,1],[1073776,2],[204808,4],[401452,1],[1077456,2],[803762,5],[790736,3],[791156,0],[559889,5],[788899,5],[788817,5],[1110224,3],[1066768,3],[1067616,3],[1073570,4],[331784,0],[1073488,3],[335912,2],[401458,0],[1077876,3],[803756,2],[790933,0],[790756,4],[559777,0],[788837,2],[788873,2],[1110644,0],[524817,4],[525073,3],[131334,2],[262161,1],[1067521,3],[266277,0],[139302,0],[204817,1],[139276,3],[204839,5],[1060881,2],[1067553,5],[1073425,3],[659973,5],[395281,1],[1138961,0],[1138952,1],[1069318,0],[1073446,3],[541408,3],[1335864,1],[1204760,1],[1135121,5],[803700,2],[594471,4],[606945,4],[1067793,0],[1067681,1],[1073573,4],[331793,3],[1073553,0],[335921,5],[401461,1],[1074596,0],[803300,5],[410228,3],[409808,3],[591633,2],[591521,0],[788834,3],[788808,5],[1107364,2],[1066244,2],[1073420,0],[541576,0],[1204786,4],[527112,1],[1135112,4],[657959,4],[607057,2],[401463,3],[803281,0],[409809,5],[598697,0],[790931,2],[1586804,0],[598241,1],[790737,2],[1595276,0],[1587882,1],[1842599,2],[1064996,0],[524388,3],[1060876,4],[1066532,4],[532898,4],[533298,1],[331815,3],[598373,3],[344421,5],[1073725,2],[1335869,0],[395303,2],[803301,2],[1586384,2],[598435,4],[1599404,1],[1587994,1],[1842570,0],[1064977,3],[524837,0],[1069573,1],[266257,2],[594434,3],[657922,0],[270380,4],[266258,2],[524850,4],[270386,3],[266252,5],[401437,1],[524549,0],[524961,5],[270385,0],[1069585,1],[1073713,1],[1139249,0],[1139240,0],[1067266,1],[1073426,5],[541520,2],[1204780,0],[1198149,0],[657930,1],[1069186,2],[1073429,2],[1204789,4],[526944,4],[1198146,0],[594442,0],[598641,1],[790869,3],[791157,2],[1586972,4],[803737,4],[663761,3],[1586572,4],[532872,4],[598353,1],[1069586,3],[533104,1],[1060902,5],[1069606,5],[1204765,4],[1073714,0],[533160,5],[532836,3],[1586840,3],[1858397,0],[1064965,1]]
```

## Exact replay core

For an integer weighted adjacency W, define the Laplacian cofactor and fraction-free elimination as follows. All arithmetic uses BigInt:
```javascript

function bareiss(A){const N=A.length;if(!N)return 1n;let prev=1n;for(let k=0;k<N-1;k++){let p=A[k][k];if(p===0n)throw Error("singular");for(let i=k+1;i<N;i++)for(let j=i;j<N;j++){let q=A[i][j]*p-A[i][k]*A[k][j];if(q%prev)throw Error("nonexact");A[i][j]=A[j][i]=q/prev;}prev=p;}return A[N-1][N-1];}
function treeWeight(w){let N=w.length;return bareiss(Array.from({length:N-1},(_,i)=>Array.from({length:N-1},(_,j)=>BigInt(i===j?w[i].reduce((s,x)=>s+x,0):-w[i][j]))));}
function check(keys,n){
 const {adj,rep}=graph(keys,n,false),V=adj.length,mp=new Map(rep.map((k,i)=>[k,i]));
 const mate=rep.map(k=>{let r=decode(k,n);for(let j=0;j<n;j++)r[j]^=(1<<n)-1^(1<<j);return mp.get(canon(r,n));});
 let mid=Array(V).fill(-1),pairs=[],w=0;for(let i=0;i<V;i++)if(mid[i]<0){mid[i]=mid[mate[i]]=w++;if(mate[i]!==i)pairs.push(i);}
 let W=Array.from({length:w},()=>Array(w).fill(0));for(let i=0;i<V;i++)for(let j of adj[i])if(mid[i]!==mid[j])W[mid[i]][mid[j]]++;
 let C=pairs.map(i=>pairs.map(j=>BigInt(i===j?adj[i].size+(adj[i].has(mate[i])?1:0):Number(adj[i].has(mate[j]))-Number(adj[i].has(j)))));
 const tw=treeWeight(W),dc=bareiss(C),tv=treeWeight(adj.map(z=>Array.from({length:V},(_,j)=>Number(z.has(j)))));
 if(tw*dc!==tv*(1n<<BigInt(pairs.length)))throw Error("factor mismatch");return {n,pairs:pairs.length,tw:tw.toString(),dc:dc.toString(),tv:tv.toString()};
}

```
Here graph(keys,n,false) builds the ordinary adjacency sets by exact lookup, and graph(keys,n,true) builds the simple converse quotient; keys from the S217 canonical generator. The directly verified through-n6 routine check constructs both factors and compares with the full determinant. To compute n7 by factorization only, replace the direct tv determinant by tw*dc/(1n<<BigInt(pairs.length)), then assert exact divisibility.

For a graph given by adjacency sets use the following DSatur feasibility method (stop=1e6 exceeds the exact 4-color proof tree). It picks maximum saturation then the greatest remaining degree, tries existing colors and at most one fresh color (symmetry under color relabeling), and prunes when an uncolored neighbor has every color forbidden. No potential coloring is discarded by these rules.
```javascript
function dsatur(adj,k,stop=1e8){
 let N=adj.length,col=new Int8Array(N);col.fill(-1);let masks=new Int32Array(N),remaining=new Int16Array(adj.map(a=>a.size)),nodes=0,solution;
 function go(left,used){nodes++;if(nodes>stop)return null;if(left===0){solution=[...col];return true;}
 let v=-1,max=-1;for(let i=0;i<N;i++)if(col[i]<0){let score=pop[masks[i]]*N+remaining[i];if(score>max){max=score;v=i;}}
 let lim=Math.min(k,used+1);
 for(let c=0;c<lim;c++)if(!(masks[v]&(1<<c))){let changed=[];col[v]=c;for(let u of adj[v])if(col[u]<0){changed.push([u,masks[u]]);masks[u]|=1<<c;remaining[u]--;}let feasible=true;for(let [u] of changed)if(pop[masks[u]]===k){feasible=false;break;}let r=feasible?go(left-1,Math.max(used,c+1)):false;
 if(r!==false)return r;for(let [u,m] of changed){masks[u]=m;remaining[u]++;}col[v]=-1;}
 return false;}
 let r=go(N,0);return {r,nodes,solution};
}

```

Three older lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish two summands, [Tate signed Smith decomposition](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) distinguishes rank and actual integral gluing, and [S219's genuine floating overflow](https://github.com/eliottcassidy2000/math/commit/49f6a0f928b75e5b1342646091aa92647a4968e2) identifies the failed calculation. This is exact finite graph counting and an all-order linear-algebra identity, not a general proof of chi=n-1 or Chan-Pak.
