# Signed inverse-rail height threshold: exact Thue–Morse obstruction

Extend the [3/10 lower height bound](https://github.com/eliottcassidy2000/each-problem/commit/31eb686c1fe55f8f1faa30a2fd6e5d4772096221) for stabilized modular meetings of two distinct fixed odd targets on one signed Collatz inverse rail. Its hypotheses and notation remain unchanged (fixed H coprime to 6, true ternary-stable strata, compatible ratio, targets prime to 3). Let t_i=u_i/P_i be the normalized offset, with t_(i+1)=(t_i+e_i)/3, e_i∈{0,1,2}. The source proves e_i is not eventually periodic by 3-adic irrationality of the log ratio and unique factorization, and log_4 M_i/P_i=min(t_i,1−t_i)+o(1).

We improve the bound to
    limsup log_4(M_i)/P_i ≥ C_TM = Σ_(j≥0) 2 τ_j / 3^(j+1)
       = 0.304937528... ,
where τ_j is parity of the number of ones in the binary expansion of j (Thue–Morse, starting 01101001...). The improvement follows from the classical symmetric-hole period-doubling countability theorem in binary dynamics and the order-preserving digit conversion to ternary. This does not assert equality for any arithmetic ratio, normality of its 3-adic digits, an actual integer meeting, or forward convergence.

## A finite graph transfer from ternary offset dynamics

Suppose limsup min(t_i,1−t_i)<C_TM. Choose c strictly between them, also c<1/3. Eventually t_i belongs to [0,c]∪[1−c,1], and the digit 1 cannot occur (it puts the next t in [1/3,2/3]). Thus all sufficiently late digits are binary after mapping 0→0,2→1.

For a fixed length k, the last k digits in reverse chronological order give an integer p with ternary digits 0,2. The actual current t lies in [p/3^k,(p+1)/3^k]. The necessary condition is
    w(p)=min(p,3^k−p−1) ≤ c 3^k.
Build the de Bruijn binary graph on words of length k−1 in **reverse chronological order**, with an edge for every length-k word satisfying this test. Chronological progression of the lift is a path in the reversed graph. If every strongly connected component of the graph is a singleton without loop or a simple directed cycle, every infinite path in either orientation eventually stays on a single periodic cycle. (The condensation is a finite DAG, and a nonempty SCC with as many edges as vertices is a cycle.) That would force eventual periodicity of e_i, impossible.

Thus a non-simple strongly connected component is necessary; it has two distinct closed excursions from a branch and supports uncountably many one-sided paths in forward orientation. The corresponding infinite 0/2 digit sequences have the property that **each** of their shifts, evaluated in base three, is in [0,c+3^−k] or [1−c−3^−k,1]. Indeed their first k digits satisfy the finite test and any tail changes the value by at most 3^−k.

## A classical countable survivor fence, transferred by digit order

Use [Glendinning–Sidorov, The doubling map with asymmetrical holes, arXiv:1302.2486v2](https://arxiv.org/abs/1302.2486), Lemma 2.12 and the symmetric specialization r_i=1/2. In this specialization the two finite words s_n,t_n are the length-2^n Thue–Morse prefix and its complement, from the substitution 0→01,1→10. Their periodic binary values a_n=0.(s_n)^∞ in base two and 1−a_n delimit a hole whose one-sided doubling-map survivor set is countable (Lemma 2.12; see also their symmetric limit in Section 4.3). We use only countability at these finite levels, not an entropy-zero inference.

The corresponding ternary values using 0→0,1→2 satisfy C_n<C_TM and converge to C_TM: they agree for 2^n digits, and their first differing digit is the first of the next block, 0 for the repeated s_n and 1 for the Thue–Morse complement. Choose n so C_n>c, then k so c+3^−k<C_n. Evaluation of binary words in base two and evaluation of their 0/2 digits in base three have the same lexicographic order, up to the binary dyadic endpoint double representations (countably many only). Thus every one-sided word produced by a branching SCC above is a binary survivor of the open hole (a_n,1−a_n). Uncountably many such words would contradict the cited countability theorem; the possible double expansions cannot turn an uncountable set into a countable one. Therefore at this k every SCC must be nonbranching, forcing eventual periodicity of e_i. Contradiction. This proves the full improved height fence.

## Independently reproducible finite certificates

Without invoking the real-dynamical theorem, one can already get the numerical lower bound 1063251416/3486784401≈0.30493752802584023 by the length-20 graph. The minimal integer threshold permitting a branching SCC, obtained by exact de Bruijn graph replay, is as follows; each numerator happens to be the length-k ternary Thue–Morse prefix (the finite calculation itself does not assume a formula).
- k=2: 2/9
- k=3: 8/27
- k=4: 24/81
- k=5: 74/243
- k=6: 222/729
- k=7: 666/2187
- k=8: 2000/6561
- k=9: 6002/19683
- k=10: 18006/59049
- k=11: 54018/177147
- k=12: 162056/531441
- k=13: 486168/1594323
- k=14: 1458506/4782969
- k=15: 4375520/14348907
- k=16: 13126560/43046721
- k=17: 39379682/129140163
- k=18: 118139046/387420489
- k=19: 354417138/1162261467
- k=20: 1063251416/3486784401
At k=20, threshold minus one has maximum SCC size 16 and no branching; at the threshold the largest SCC has 84 vertices and a branching component exists. All integer weights are exactly representable in double arithmetic at these finite lengths; no numerical approximation to any log enters.

Replay fixed threshold (test at w0−1 and w0):
```js
function check(k,t){let N=1<<k,n=N>>1,b=3**k,mask=n-1,w=new Float64Array(N);for(let i=0;i<N;i++){let v=0;for(let j=k-1;j>=0;j--)v=3*v+2*((i>>j)&1);w[i]=Math.min(v,b-v-1);}
const vis=new Uint8Array(n),order=[];
for(let s=0;s<n;s++)if(!vis[s]){vis[s]=1;let stack=[s],pos=[0];while(stack.length){let u=stack.at(-1),i=pos.at(-1);if(i>=2){order.push(u);stack.pop();pos.pop();continue}pos[pos.length-1]++;let e=(u<<1)|i,v=e&mask;if(w[e]<=t&&!vis[v]){vis[v]=1;stack.push(v);pos.push(0)}}}
let comp=new Int32Array(n);comp.fill(-1);let id=0;
for(let i=order.length-1;i>=0;i--){let s=order[i];if(comp[s]>=0)continue;let stack=[s];comp[s]=id;while(stack.length){let u=stack.pop();for(let j=0;j<2;j++){let e=(j?n:0)|u,v=e>>1;if(w[e]<=t&&comp[v]<0){comp[v]=id;stack.push(v)}}}id++}
let vct=new Int32Array(id),ect=new Int32Array(id);for(let u=0;u<n;u++){vct[comp[u]]++;for(let j=0;j<2;j++){let e=(u<<1)|j,v=e&mask;if(w[e]<=t&&comp[v]===comp[u])ect[comp[u]]++}}
let max=0;for(let z of vct)max=Math.max(max,z);return {branch:ect.some((z,i)=>z>vct[i]),max};}
const cut=1063251416;
if(check(20,cut-1).branch||!check(20,cut).branch)throw Error("cut");
```
The use of a forward word rather than its reverse in the graph does not affect the SCC sizes or existence of branching: word reversal is the directed-graph reversal isomorphism. The proof above fixes its interpretation explicitly.

This result combines the archived modular inverse ladder with a genuinely different symbolic exclusion theorem. The binary Thue–Morse number is not itself the ternary height constant, and the transfer is via digit order, not a numerical analogy.
