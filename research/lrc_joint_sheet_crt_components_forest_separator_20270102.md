# Joint sheet CRT components and exact forest separator count (S92)

2027-01-02, Cauchy. Actual [S92 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49803-L49819) and [perturbed-sheet scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_perturbed_sheet_discrepancy_codex_s92.py) read. Its union bound charges h/7+Σgcd/b for the whole parked bank. There is a stronger exact quotient decomposition that preserves shared actual sheet residues.

Write τ=(n+u)/b, n mod b, for an exactly dilated core bE. At threshold 1/(2q), each parked speed v_i has sheet period B_i=b/gcd(v_i,b). Define A_i(u)⊂Z/B_i as its safe residue set. We know |A_i|≥B_i−ceil(B_i/q) by the sharp integer sheet bound. No independence presumed.

## CRT components

Make a graph on named parked speeds, with edge ij iff gcd(B_i,B_j)>1. Let Q_C=lcm_{i in C} B_i for each connected component C. Different Q_C are pairwise coprime. Let

F_C(u)=#{n mod Q_C : n mod B_i in A_i(u) for all i in C}.

Exactly
safe_sheet_fraction = ∏_C (F_C(u)/Q_C).
Indeed n mod b projects uniformly onto the CRT product over the Q_C; all conditions in C depend only on its own coordinate. This is conditional on the *literal* u, and does not assert factorization after integration over u. For pairwise coprime B_i the pointwise factorization is into single-runner counts.

The source union bound therefore improves to a product lower bound
∏_C max(0,1−Σ_{i∈C} ceil(B_i/q)/B_i).
An exact zero (or merely failure of this sufficient lower bound) must occur in a component with zero union floor. If c=|C|<q, some member B_i must satisfy B_i≤q floor((c−1)/(q−c))+1+((c−1) mod(q−c)), by the previous exact last-failing-dilation theorem. This uses component size c rather than total h. At q7 and c=1,...,6 the cutoffs are 1,2,3,8,15,36, a genuine improvement over the archived 7h/(7−h) bound. Even when the original union floor is zero, disjoint coprime components can retain positive product.

Explicit example q7, B=(2,3,5,7,11,13), b=30030, choose v_i=b/B_i. The conservative joint global union floor vanishes (sum>1), but the CRT-product floor is exactly 72/455>0 for every u. Integrating over any positive-measure core-safe set gives strict positive total safe mass.

## Exact forest dynamic program

General CRT says an allowed tuple (r_i∈A_i) has a unique combined residue mod Q_C iff r_i≡r_j mod gcd(B_i,B_j) for every edge. That condition is sufficient, not just necessary, including noncoprime moduli. If the quotient graph on C is a tree, root it. For child i with parent p write d_ip=gcd(B_i,B_p). Pass the vector

M_(i→p)(a)=Σ_{r∈A_i, r≡a mod d_ip} ∏_{children j} M_(j→i)(r mod d_ij).

At the root sum over A_root with no parent constraint. This equals F_C by literal summation over the pairwise CRT compatibility tests. It stores only the separator residues and runs with O(Σ B_i(1+deg_i)) arithmetic operations, after constructing A_i, instead of enumerating all Q_C sheets. Cyclic components may use a larger separator or direct count; no forest assertion is made for them.

## Finite replay

25000 seeded exact banks, b≤600, q≤10, h≤8, rational u. Every CRT product agrees with literal sheet scan. 26096 component counts, 1222 forest components independently verified by the separator recursion. 3 sampled banks had zero global integer union floor but positive component product. Example b=30,q=7,v=[70,81,20,27] with periods [3,10,3,10] gives 12 literal safe sheets and guaranteed floor1/5. The explicit pairwise-coprime example above gives the much stronger universal obstruction separation.

Three archive lenses: [any coordinate can carry modulus](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27811-L27819) discourages self-carried axis assumptions; [cut/cycle sector-moment split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44391-L44399) retains joint interactions; [information ratio](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63641-L63649) reminds that finite samples cannot establish a global rate. The [joint switch legality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) motivates the literal shared endpoint residue. This is a discrete conditional sheet-count theorem, not a solution of general LRC.

## Replay
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}\nlet seed=92;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}\nlet tests=0,forest=0,improved=0,example=null,components=0;\nfor(let z=0;z<25000;z++){let b=2+rand(599),q=2+rand(9),h=1+rand(8),D=127,u=rand(D),v=Array.from({length:h},()=>1+rand(3*b)),B=v.map(x=>b/gcd(x,b)),adj=B.map(()=>[]),A=B.map((x,i)=>Array.from({length:x},(_,n)=>{let y=v[i]*(n*D+u)%(b*D);return 2*q*Math.min(y,b*D-y)>=b*D?1:0}));for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)if(gcd(B[i],B[j])>1){adj[i].push(j);adj[j].push(i)}\nlet done=new Set,prod=1,Qall=1,lb=1;for(let i=0;i<h;i++)if(!done.has(i)){let C=[i];done.add(i);for(let k=0;k<C.length;k++)for(let j of adj[C[k]])if(!done.has(j)){done.add(j);C.push(j)}components++;let Q=C.reduce((x,j)=>lcm(x,B[j]),1),count=0;for(let n=0;n<Q;n++)if(C.every(j=>A[j][n%B[j]]))count++;let edges=C.reduce((x,j)=>x+adj[j].length,0)/2;if(edges===C.length-1){forest++;function dfs(i,p){let g=p<0?1:gcd(B[i],B[p]),out=Array(g).fill(0),children=adj[i].filter(j=>j!==p).map(j=>[gcd(B[i],B[j]),dfs(j,i)]);for(let r=0;r<B[i];r++)if(A[i][r])out[r%g]+=children.reduce((w,[d,v])=>w*v[r%d],1);return out}if(dfs(i,-1)[0]!==count)throw Error(\"tree\")}Qall*=Q;prod*=count;lb*=Math.max(0,1-C.reduce((s,j)=>s+Math.ceil(B[j]/q)/B[j],0))}\nlet actual=0;for(let n=0;n<b;n++)if(A.every((x,i)=>x[n%B[i]]))actual++;if(prod*(b/Qall)!==actual||actual/b+1e-10<lb)throw Error(\"components\");let old=Math.max(0,1-B.reduce((s,d)=>s+Math.ceil(d/q)/d,0));if(old===0&&lb>1e-10){improved++;if(!example)example={b,q,h,v,B,actual,lb}}tests++}\nlet B=[2,3,5,7,11,13],b=B.reduce((x,y)=>x*y,1),num=B.reduce((x,d)=>x*(d-Math.ceil(d/7)),1),g=gcd(num,b);return{tests,forest,components,improved,example,explicit:[b,num/g,b/g]};")());
```
