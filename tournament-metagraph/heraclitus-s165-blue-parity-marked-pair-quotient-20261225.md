# S165 blue skeleton: all-order triangle bipartition and a marked odd-cycle parity transfer

25 Dec 2026. Chronological source [S165](https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3), actual pos_skeleton_deep_s165.py L1–250 and its output L1–150. The source's blue edges are antipodal changes of all nonbase arcs while keeping one fixed directed Hamilton spine. They are not single physical arc flips. The proof below identifies the odd-order bipartition and makes higher odd-cycle parity an exact smaller tournament observer.

Fix n=2m+1, spine 0→1→…→2m, reversal ρ(i)=2m−i. The grid-symmetric (GS) bits mean that ρ is an anti-automorphism. Denote the spine-antipodal map F which reverses all nonconsecutive arcs. F preserves GS. We use the actual cell marking, not the assumption that every self-converse board or every choice of spine has the same GS representation.

## 1. Exact triangle bipartition

A directed triangle of a GS board is paired with its reflected/reversed triangle. Modulo 2 only fixed triangle supports contribute. Such a support must contain the central vertex c=m and one pair {c−i,c+i}, i=1,…,m. For i=1 both contacts with c lie on the spine and are fixed under F, whereas the outer arc flips, so the cyclic status toggles. For i>1 all three arcs reverse, preserving cyclic status. Hence
    c_3(F(T))−c_3(T)≡1 mod2.
This proves the blue skeleton's odd-order bipartition, including absence of blue self-loops, for EVERY odd n; it does not assume the n=5 census or a particular isomorphism. At even order no fixed triple support exists under the fixed-point-free reversal, so all GS boards have even triangle count and this observer cannot bipartition their blue edges.

## 2. Literal pair quotient for all odd cycle parities

Let a_i=c−i,b_i=c+i. For distinct pair labels i,j, the 2×2 directed-contact matrix M_ij from {a_i,b_i} to {a_j,b_j}, reduced modulo 2, has form
    [[x,y],[1+y,1+x]].
Both row sums are w_ij=x+y; both column sums are 1+w_ij. Since direction is antisymmetric and reflection is an anti-automorphism, w_ji=1+w_ij. Thus w is a genuine tournament on the m pair labels (interpreting 0/1 entries as directed arc choices). Under F both x and y toggle except when |i−j|=1, where one same-shore arc is on the fixed spine. Therefore the quotient w' is obtained by reversing exactly its adjacent-label path edges, not by taking its global converse.

Let p_i=(A_{c,a_i},A_{c,b_i}) be the row of central contacts and q_i=(A_{a_i,b_i},A_{b_i,a_i})^T the column of crossing contacts. Each has entry sum one. For any j with 1≤j≤m,
    c_(2j+1)(T) mod2
      = Σ_{i_1,…,i_j distinct} p_(i_1) M_(i_1 i_2)…M_(i_(j−1)i_j) q_(i_j).
Indeed reflection followed by cycle reversal pairs all directed simple cycles except the invariant ones. An invariant odd cycle must contain its unique fixed vertex c. Starting at c it runs along one marked representative of each of j distinct pairs, crosses from its last representative to its mirror, then returns by the forced reverse reflected sequence. Conversely every such choice is an invariant cycle, with exactly one orientation and no overcount because we start at c. The formula works in F2; the analogous sum over integers counts the invariant cycles themselves.

Write e_i=A_{a_i,b_i}, so q_i=(0,1)^T+e_i(1,1)^T in F2. The formula is affine in the m independent crossing-edge bits e_i. Since M_ij 1=w_ij 1 and p_i1=1, the coefficient of e_i is the parity P_j(w;i) of all directed simple j-vertex paths in w ending at i (take P_1=1). Thus the change under F is affine in e with **linear coefficients**
    Δ_j coefficient at e_i = P_j(w;i)+P_j(w';i).
The constant term includes the changes in central contacts and other pair orientations; it is kept fixed when varying e. This is an exact named path-endpoint reduction for the higher-cycle parity change (not Hamilton heights). It also shows why the unconditional distribution is not read merely by the number of independent crossing bits: the rank of the endpoint-parity difference bank varies with w.

## 3. Exact finite controls and a new rank question

Under uniform GS bits the pair quotient w is uniform: one free bit per pair specifies w independently, along with additional orbit bits, and the crossing bits e are separate. The rank of the linear map e→(Δ_2,…,Δ_m) conditional on w (and the noncrossing data) has the following exhaustive histogram:
    m=2: rank 1 occurs 2 times;
    m=3: rank 2 occurs 8 times;
    m=4: ranks 1,2,3 occur 4,20,40 times;
    m=5: ranks 1,2,3,4 occur 8,144,504,368 times.
In particular conditional full rank fails already at nine physical sites. Independently enumerating all GS boards through nine sites gives uniform *unconditional* higher-parity change vectors: for n=5 both Δ_2 values occur 8 times; n=7 all four higher vectors occur 128 times; n=9 all eight occur 8192 times. We do not extrapolate unconditional uniformity to all n without a proof of how the affine cosets mix.

## Exact rank replay

```js
function test(m){let E=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)E.push([i,j]);let rankHist={};
for(let x=0;x<2**E.length;x++){
 let A=Array.from({length:m},()=>Array(m).fill(0)),B=Array.from({length:m},()=>Array(m).fill(0));
 for(let [k,[i,j]] of E.entries()){let v=x>>k&1;A[v?i:j][v?j:i]=1;let z=v^(j===i+1?1:0);B[z?i:j][z?j:i]=1}
 let paths=A=>{let p=Array(m).fill(0),dp=Array(1<<m).fill(0);for(let i=0;i<m;i++)dp[1<<i]=1<<i;
 for(let mask=1;mask<(1<<m);mask++){let k=0;for(let j=0;j<m;j++)if(mask>>j&1)k++;p[k-1]^=dp[mask];for(let u=0;u<m;u++)if(dp[mask]>>u&1)for(let v=0;v<m;v++)if(!(mask>>v&1)&&A[u][v])dp[mask|1<<v]^=1<<v}return p};
 let p=paths(A),q=paths(B),r=p.map((v,i)=>v^q[i]),basis=[],rank=0;
 for(let t of r){for(let b of basis)t=Math.min(t,t^b);if(t){basis.push(t);basis.sort((a,b)=>b-a);rank++}}
 rankHist[rank]=(rankHist[rank]??0)+1
}return rankHist}
if(JSON.stringify([2,3,4,5].map(test))!==JSON.stringify([{"1":2},{"2":8},{"1":4,"2":20,"3":40},{"1":8,"2":144,"3":504,"4":368}]))throw Error("rank");
```

Archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [signed rotation](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9), and [marked endpoint quotient](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). All keep the literal paired names before forgetting the orientation. Cauchy's [weighted flip quotient](https://github.com/eliottcassidy2000/each-problem/commit/745e1844f6a242e2e754fc80f93eb94dff0d7fb9) instead changes one physical edge; the present block quotient is specifically the antipodal tiling flip. No unrestricted Chan–Pak or self-converse census theorem follows.
