# Weighted cotree signed repair with exact counting and defect-cover parameter

2026-12-24 · Cauchy rotation 234/5413. [Pinned score-Ferrers source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md).

**Theorem.** On n sites, every pair has report d_ij∈{−1,0,1}, and positive cost w_ij for disagreeing with b_j−b_i. Suppose an arbitrary rooted binary leaf hierarchy is supplied such that each internal split has either all zero marks, or all nonzero marks in arbitrary orientations, and one common cost w_v per pair across its split. Then exact minimum weighted repair and exact number of optimal assignments are computable in O(n²) arithmetic operations, including input score setup. Arbitrary unary costs and forced bits are permitted. In particular all unweighted reports whose zero graph is a cograph are solved exactly (a cotree gives precisely such a hierarchy), including the source's zero-clique partitions and full tournaments.

Proof: Let A be zero-bit side. For nonzero marks orient i→j when d_ij=+1, otherwise j→i. Write W=total nonzero weight, s_i=weighted out−in. The weight of satisfied nonzero marks is directed weighted cut A→complement. Its double equals total nonzero crossing weight plus Σ_A s_i. The disjoint zero contribution is its own weighted cut. Hence
2E=2W−Σ_{i∈A}s_i+Σ_v α_v B_v(a_L,a_R),
B_v(a,b)=a(n_R−b)+b(n_L−a),
where a_L and a_R are counts in A under the two child trees, and α_v=−w_v for nonzero split, +2w_v for zero split. Every unordered pair belongs to exactly one LCA split, so this identity does not require uniform orientations. For leaf i table F_i(0)=0,F_i(1)=−s_i; add twice the relevant unary cost and forbid pinned bits. For v:
F_v(k)=min_{a+b=k}(F_L(a)+F_R(b)+α_v B_v(a,b)).
Minimum repair is W+min_k F_root(k)/2. For each minimizing transition multiply child optimum counts, summing over ties; root similarly. Every assignment appears once. Work ∑_v (n_L+1)(n_R+1)=O(n²): ∑ n_L n_R=C(n,2), ∑ n_v≤n(n+1)/2, O(n) nodes. The numerator parity identity ensures physical integral costs in integer case.

**Defect-cover extension.** Given a baseline hierarchical report (above) and arbitrary actual reports or weights differing only on edge set D, let K be a supplied vertex cover of D, |K|=k. Condition on the 2^k bits on K. For both endpoints in K the defect cost difference is constant. For one endpoint outside K it is unary in that endpoint; no edge has both endpoints outside K. Thus solve 2^k forced/unary baseline DPs, add constants, and select min over assignments; counts add over ties because the pinned K values are distinct. Complexity O(2^k n²) including exact count. The signs of the corrections need not be nonnegative; finite DP remains valid. This improves exponential dependence on number of corrupted pairs to dependence on covering vertices, even when a single named hub has arbitrarily many defects.

Randomized controls: 1,000 hierarchical arbitrary weighted reports at n2..11; every assignment independently scanned (409,200 subsets). All minimum costs and optimizer counts agree. Replay:
```javascript
let seed=22810;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
let checks=0,subsets=0;for(let n=2;n<=11;n++)for(let z=0;z<100;z++){let arcs=[],s=Array(n).fill(0),W=0;
function gen(a,b){if(b-a===1)return{n:1,id:a};let k=a+1+rand(b-a-1),L=gen(a,k),R=gen(k,b),zero=rand(2),w=1+rand(9);for(let i=a;i<k;i++)for(let j=k;j<b;j++){let d=zero?0:(rand(2)?1:-1);arcs.push([i,j,d,w]);if(d){W+=w;s[i]+=d*w;s[j]-=d*w}}return{n:b-a,L,R,alpha:zero?2*w:-w}}
let root=gen(0,n);
function DP(v){if(v.n===1)return[[0,1],[-s[v.id],1]];let a=DP(v.L),b=DP(v.R),C=Array.from({length:v.n+1},()=>[Infinity,0]);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){let x=a[i][0]+b[j][0]+v.alpha*(i*(v.R.n-j)+j*(v.L.n-i)),c=a[i][1]*b[j][1];if(x<C[i+j][0])C[i+j]=[x,c];else if(x===C[i+j][0])C[i+j][1]+=c}return C}
let T=DP(root),m=Math.min(...T.map(x=>x[0])),count=T.filter(x=>x[0]===m).reduce((s,x)=>s+x[1],0);let b=Infinity,c=0;for(let mask=0;mask<(1<<n);mask++){let e=0;for(let[i,j,d,w]of arcs){let bi=(mask>>i)&1,bj=(mask>>j)&1;if(bi-bj!==d)e+=w}if(e<b){b=e;c=1}else if(e===b)c++;subsets++}
if(2*b!==2*W+m||c!==count)throw Error("mismatch");checks++}console.log({checks,subsets})
```

Three niche roots: [March determinant vs score at n5](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c), [November observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a), [regular seed modular substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). Abel's [square-sum endpoint compression](https://github.com/eliottcassidy2000/each-problem/commit/df3d8463206d13be95a5b2ae264f7eaccf510daa) similarly packages arbitrary interior detail into named boundary pieces; here the exact transfer variable is cardinality with an additive weighted score, not an unrestricted general graph routing result. General signed repair remains NP-hard; neither Chan–Pak nor Erdős #151 is proved.
