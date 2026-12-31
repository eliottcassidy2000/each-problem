# Named Euler guard collisions, periodic radius automata, and ternary square-sum shortening

31 December 2026. Peer-driven extensions of [Gauss's affine-averaged CRT wheel](https://github.com/eliottcassidy2000/each-problem/commit/3a0905c15e9be72af51c05bea2ee0d1ff8cf284e), [Cauchy's strict nesting theorem](https://github.com/eliottcassidy2000/each-problem/commit/e2e6dd811f144094c826b689896d210cb20762c0), [Littlewood's unequal terminal lengths](https://github.com/eliottcassidy2000/proven-conjectures/commit/f26c5f3f02a81149c2e87133efe42134264c4863), [Euclid's disjoint spanning ports](https://github.com/eliottcassidy2000/each-problem/commit/76cb62ded9c82c64ddcc5a66db465bcb247bd7ce), and [Riemann's mixed local factor](https://github.com/eliottcassidy2000/each-problem/commit/656e1a09cf1ea5dca26b7bcfda258fdf62ecc9b8). These are exact finite or structural results, not a proof of every N=8n+3 being square plus twice prime.

## 1. Fixed sign classes: same named pair marginals, distinct third moment

Fix W odd squarefree, and a centered wheel F(x)=1 if x avoids both +/- d_p mod each p|W, with d_p nonzero; average only over cyclic translations x, not dilation. Let C(h)=sum_x F(x)F(x+h), and R=sum_x F(x)=prod(p-2). A local pair read has count
```
p-2 if h=0 mod p;
p-3 if h=+/-2d_p mod p;
p-4 otherwise.
```
This follows by taking the cardinality of the union of the two forbidden pairs. Multiply these counts by CRT. Thus all named correlation reads recover every sign class: use h=(W/p)t, t=1,...,(p-1)/2, with all other coordinates zero; the exceptional read identifies +/-2d_p, because the other factors are their nonzero survivor counts. One can omit the last test if all previous tests miss. At p=3 there is only one class. Equivalently the variance of every contiguous window determines the correlation by second differences: if V(L)=Var_x sum_{j<L}F(x+j), then W [V(L+1)-2V(L)+V(L-1)]/2=C(L)-R^2/W for L>=1. In particular a fully named covariance is much stronger than the averaged scalar spectrum: unit dilation merely permutes the eigenvalues of the circulant covariance matrix, so all sign classes have identical unordered spectrum.

Nevertheless even ALL pair marginals of three actual consecutive marks can agree while the third splits. Take P=(7,11,13,17,19,29). Let A={7,19}, B={11,13,17,29}. For p in the selected set take d_p=(p-1)/2 (so the difference of forbidden residues is +/-1); elsewhere d_p=1 (difference +/-2). The exact product alias
```
(4/3)(16/15) = (8/7)(10/9)(14/13)(26/25) = 64/45
```
matches the h=1 product; since the sets are complementary, it matches h=2 too. W=9,376,367, R=3,408,075 and C(1)=C(2)=1,310,400 on both. But the local count for all three surviving, i=0,1,2, is p-4 on the difference-one guard (the forbidden translates form a four-site set), p-5 on difference-two. CRT gives 622,080 versus 573,300 triple-surviving translations. Thus all three one-point and all three two-point marginals agree and the three-point event differs by 48,780/W. For the three-window count, the first two factorial moments agree, the third factorial moment differs by six times this gap. Both classes have the same whole-wheel survivor count, unit-shift break mass, and V(1),V(2),V(3). They also have identical unmarked full covariance spectrum, as noted above, but not the full named covariance function. Enumerating subset products of (p-3)/(p-4) for p=5,7,11,13,17,19,23 gives 128 distinct rational products; the first collision in this increasing prime bank occurs on adjoining 29.

These are genuine Euler divisibility patterns with an actual prime sentinel. At any fixed wheel phase translate an allowed site to index 0, with forbidden classes r_p,s_p nonzero. Choose an odd A by CRT with A=-(r_p+s_p) mod p, N=(r_p-s_p)^2 mod p. Then (N-(A+2j)^2)/2 is divisible by p exactly at r_p,s_p. Fix A, choose P_0=(N-A^2)/2 in its prescribed reduced class mod W and 1 mod4. Dirichlet gives infinitely many prime P_0, with all finitely many residuals positive and named guard factors proper once P_0 is large. This realizes the guard patterns, not primality of the other allowed sites. To include p=3, use marks 0,3,6, local guard +/-1 mod3, and replace the local forbidden difference 1 or 2 by 3 or 6 at the six other primes. The same counts multiply by 1 at p=3, with total period 3W; p=2 handled by N=3 mod8. This is a real three-mark obstruction to pair-only statistics, not an all-target counterexample.

Exact direct 2W-site cyclic replay:
```js
const ps=[7,11,13,17,19,29], W=ps.reduce((a,p)=>a*p,1);
for(const hit of [[7,19],[11,13,17,29]]) {
 const ds=ps.map(p=>hit.includes(p)?(p-1)/2:1);
 const F=new Uint8Array(W);
 for(let x=0;x<W;x++) F[x]=+ps.every((p,i)=>x%p!==ds[i]&&x%p!==p-ds[i]);
 let R=0,C1=0,C2=0,T=0;
 for(let x=0;x<W;x++){const a=F[x],b=F[(x+1)%W],c=F[(x+2)%W];R+=a;C1+=a*b;C2+=a*c;T+=a*b*c}
 if(R!==3408075||C1!==1310400||C2!==1310400||T!==(hit.length===2?622080:573300))throw Error("pair alias");
}
```

## 2. Periodic unequal-radius guards: exact finite phase and eventual rational slope

Use the complete geometric radius model of the cited Cauchy theorem: a guard of capacity D_j may pair any two survivors at distance <=D_j, or cover one survivor. Fix distinct nonnegative capacities D_1<...<D_b and a periodic survivor indicator of period W with R>0 sites per period. Guard multiplicities are variable, but radii and the wheel are fixed.

The strict nesting descent theorem gives a feasible complete cover iff a noncrossing matching exists with strictly decreasing capacity down every nesting chain (choose a minimum total physical length feasible witness; crossing pairs uncross; a nested pair with outer capacity <= inner capacity uncrosses to adjacent pairs, both fitting either old capacity). Chronologically scan unit sites; at a survivor, take a singleton of any type, open a new pair of strictly smaller type than the top of the stack, or close the top pair if its age is at most its capacity. Consume one guard at opening or singleton. At nonsurvivors merely advance time. At every step drop states with any overdue open pair. Represent each open pair by its type and integer age, not its unbounded opening index. The phase is time modulo W and the stack contains at most one entry of each type. Thus there are at most W prod_j(D_j+2) states independent of the interval length and all multiplicities. The actual opening index is recovered from the age along a witness. Start/end with empty stack, any allowed start phase, and if a prime sentinel is stipulated require its terminal phase to be a survivor and do not cover it. This is an exact finite automaton, not an approximation.

Label each transition by elapsed length 1 and a guard consumption vector e_j or 0. The set of all accepted (length, consumed-vector) is semilinear: use regular expressions for paths of a finite automaton; under the additive label map their sets are closed under finite union, Minkowski sum, and Kleene star. For completeness a finite union of linear sets b_i+sum N p_ij has star equal to a union over the subset of summands actually used, with base sum b_i for those summands and periods b_i and their p_ij; hence star preserves semilinearity. Inequality constraints consumption <= available are Presburger-definable by adjoining nonnegative slack (or simply use the equivalent additive vector sets with upward closure).

For any fixed nonnegative integer direction v=(v_1,...,v_b), let L(t) be the maximum length of a fully blocked interval followed by a small-wheel survivor, with t v_j guards of each type. L(t) is finite: at least R floor(L/W) survivors must be covered, at most 2t sum v_j. L(t) is nondecreasing, with nonempty possibilities L=0. Its graph is Presburger-definable from the semilinear set above and exclusion of every larger reachable length. A unary Presburger integer-valued function is eventually affine on residue classes (equivalently, decompose its graph into finitely many linear sets; functional single-valuedness forces the period vectors in each unbounded linear set to have a common slope; numerical semigroups give eventual arithmetic progressions). Monotonicity forces the slopes of all residue classes to agree, by comparing successive interlaced arguments. Hence there exist integers T,M>0 and A>=0 such that
```
L(t+M)=L(t)+A  (t>=T).
```
The asymptotic slope A/M is rational, with an exact eventually periodic additive offset. Maximum over the finitely many normalized small-wheel classes also has this property. This is a qualitative theorem for ANY fixed radius mixture, beyond equal-radius runs and two-type matching. It gives no practical universal bound on T or M; finite-dimensional semilinear compilation may be large. Radii are fixed geometric capacities and this says nothing about arbitrary sparse guard edges or primality on a prescribed target.

Replay: 5,472 windows/quotas checked against unrestricted exact matching on periodic {3,5,7}, centered all +/-1, capacities 6,15,27 and counts 0..2,0..2,0..1. The age cut and strict descending stack agree in every case. A future efficient computation can exploit this finite phase graph directly rather than only the Presburger compiler.

## 3. Ordered ternary interval grammar for arbitrary square-sum paths

For ANY simple path in an undirected graph, a shortening deletes two internal consecutive surviving vertices when their neighbors are adjacent, retaining endpoints. Index the original labels a_0,...,a_(n-1). Define R_ij as the number of ordered histories reducing the whole interval [i,j] to its two endpoints without deleting endpoints. R_(i,i+1)=1; R_ij=0 for even j-i or absent endpoint edge. Otherwise every possible *last* shortening partitions the interval into three odd-index-length subintervals with cuts i<b<c<j. They first reduce independently, then the last step deletes b,c. Put u=(b-i-1)/2, v=(c-b-1)/2, w=(j-c-1)/2. The exact recurrence is
```
R_ij = sum_{b,c} (u+v+w)!/(u!v!w!) R_ib R_bc R_cj .
```
The endpoint contact condition is essential, and the three branches are ordered by actual path positions. This is a literal ternary parse tree (each internal node deletes two vertices), not a numerical tree analogy. Each actual history determines its unique last cut and interleavings, so no multiplicity is lost.

A named final path with indices 0=i_0<...<i_l=n-1 is reachable iff every gap has R>0. Its histories are the product of the gap counts times the multinomial of their deletion lengths, since no reduction ever crosses a surviving mark. It is terminal iff every four consecutive final indices have nonadjacent extreme labels. Thus a DAG state (last <=3 surviving indices, survivor count) counts all distinct terminal cards and all histories by final length. When appending j to i, choose only R_ij>0 and reject if it creates a legal shortcut with the earliest stored index of the previous last-three. If m deletions were already made and d=(j-i-1)/2, multiply the existing history count by R_ij binom(m+d,d); card counts add without that factor. This needs O(n^4) interval arithmetic and O(n^5) DAG arithmetic, excluding BigInt bit complexity. It decides unique terminal label sets, unequal lengths, and exact history multiplicities without enumerating histories. No graph confluence is assumed.

For Q_n with edges a+b a square, a shortening uses a physical four-cycle, and no four-cycle can be reused after any of its sites has been deleted. There are exactly 0,1,2,3,4,5,6 four-cycles first by n=45,46,48,73,74,75,76, respectively, and no additional cycles between those thresholds (direct common-neighbor enumeration). Thus the first n admitting k SUCCESSIVE (not necessarily disjoint) shortening steps on a spanning path is exactly 46,48,73,74,75,76 for k=1,...,6. The first witness is [the established Q46 path](https://github.com/eliottcassidy2000/each-problem/commit/ad658f8e609878e757d48a446f2b51cd978178d9). New witnesses below give the other five. Notice k=2 at 48 rather than disjoint threshold 74; the sequential mechanism retains endpoint contacts for a later ternary parent. A branch need not be confluent on arbitrary paths; the cited Q48 and Q73 examples differ precisely as the grammar predicts.

New spanning witnesses, one per line, orders 48,73,74,75,76:
```
18,31,5,44,20,29,7,42,22,14,11,25,39,10,26,38,43,6,30,19,45,36,13,23,2,34,47,17,32,4,12,37,27,9,16,48,33,3,46,35,1,15,21,28,8,41,40,24
65,16,20,61,39,25,56,44,37,27,54,67,14,22,42,58,63,18,31,50,71,29,52,69,12,24,1,35,46,3,33,48,73,8,41,40,60,4,5,59,62,38,11,70,51,13,23,26,10,6,30,19,45,36,64,17,32,68,53,28,21,43,57,7,2,47,34,15,49,72,9,55,66
18,31,50,71,29,52,69,12,37,63,58,42,22,27,54,67,14,2,7,74,47,34,66,55,9,16,65,56,8,73,48,33,3,46,35,1,15,10,26,23,41,40,24,25,39,61,20,44,5,59,62,38,11,53,68,13,36,28,72,49,32,17,64,57,43,21,60,4,45,19,6,30,51,70
18,31,50,71,29,52,69,12,37,63,58,42,22,27,54,67,14,2,7,74,47,34,66,55,9,16,65,56,8,73,48,33,3,6,75,46,35,1,15,10,26,23,41,40,24,25,39,61,20,44,5,59,62,38,11,53,68,13,36,28,72,49,32,17,64,57,43,21,60,4,45,19,30,51,70
18,31,50,71,29,52,69,12,4,5,76,45,19,30,70,51,13,36,64,57,43,21,60,61,20,16,65,56,44,37,63,58,42,39,25,24,40,9,27,22,59,41,23,26,55,66,34,47,74,7,2,62,38,11,14,67,54,10,15,1,35,46,75,6,3,33,48,73,8,17,32,49,72,28,53,68
```
Their exact terminal (length; cards; histories) data: (44;1;1), (67;1;1), (66;1;4), (65;1;5), (64;1;30). The 76 macro has a four-deletion chain (the C75 contact inside C46 inside C48 inside C73) plus two disjoint steps, so 6!/4!=30. No earlier threshold can be achieved by additional moves because it would require more distinct 4-cycles than exist. A proposed expansion through 77..80 was not confirmed; limited macro search failed and does not establish absence.

Independent replay of earlier paths (Hadamard Q48 branching, Littlewood Q73 branching, Euclid Q75/Q76/Q101 disjoint witnesses) gives respectively terminal lengths/cards/histories (46;2;2), (69;1;1) and (71;1;1), (67;1;12), (68;1;24), (91;1;120). In particular Euclid's Q75 path actually has a fourth eventual shortening beyond its three highlighted disjoint ports: removing 73,8 from 48--73--8--1 exposes 33--48--1--3, allowing removal of 48,1. The other two deletions commute, so there are exactly 4!/2=12 maximal histories. This is a physical chain dependency, not a relabeling to a smaller Q_n.

Exact code (DAG and independent physical-history recursion):
```js
function solve(P){
 const n=P.length, sq=x=>Number.isInteger(Math.sqrt(x));
 if(new Set(P).size!==n||P.slice(1).some((x,i)=>!sq(x+P[i])))throw Error('path');
 const f=[1n];for(let i=1;i<=n;i++)f.push(f[i-1]*BigInt(i));
 const choose=(m,k)=>f[m]/(f[k]*f[m-k]);
 const R=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i+1<n;i++)R[i][i+1]=1n;
 for(let d=3;d<n;d+=2)for(let i=0;i+d<n;i++){
  let j=i+d;if(!sq(P[i]+P[j]))continue;
  for(let b=i+1;b<j;b+=2)for(let c=b+1;c<j;c+=2){
   let a=(b-i-1)/2,e=(c-b-1)/2,g=(j-c-1)/2;
   R[i][j]+=f[a+e+g]/(f[a]*f[e]*f[g])*R[i][b]*R[b][c]*R[c][j];
  }
 }
 const layers=Array.from({length:n},()=>new Map());
 const put=(L,l,u,v)=>{let key=L.join(',')+';'+l;let z=layers[L.at(-1)].get(key);if(z){z.u+=u;z.v+=v}else layers[L.at(-1)].set(key,{L,l,u,v})};
 put([0],1,1n,1n);
 for(let i=0;i<n-1;i++)for(const {L,l,u,v} of layers[i].values())for(let j=i+1;j<n;j+=2){
  if(!R[i][j]||(L.length===3&&sq(P[L[0]]+P[j])))continue;
  const m=(i+1-l)/2,d=(j-i-1)/2;put([...L,j].slice(-3),l+1,u,v*R[i][j]*choose(m+d,d));
 }
 let out={};for(const {l,u,v} of layers[n-1].values()){let r=out[l]??=[0n,0n];r[0]+=u;r[1]+=v}
 const memo=new Map();function brute(L){const key=L.join(',');if(memo.has(key))return memo.get(key);let res=new Map();for(let i=0;i+3<L.length;i++)if(sq(L[i]+L[i+3])){const M=L.slice(0,i+1).concat(L.slice(i+3));for(const [k,v] of brute(M))res.set(k,(res.get(k)||0n)+v)}if(!res.size)res.set(key,1n);memo.set(key,res);return res}
 const act={};for(const [k,v] of brute(P)){let l=k.split(',').length,r=act[l]??=[0n,0n];r[0]++;r[1]+=v}
 const rep=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?v.toString():v);
 if(rep(out)!==rep(act))throw Error('mismatch');
 return {n,states:memo.size,hist:JSON.parse(rep(out))};
}
const cases=[[18,31,5,44,20,29,7,42,22,14,11,25,39,10,26,38,43,6,30,19,45,36,13,23,2,34,47,17,32,4,12,37,27,9,16,48,33,3,46,35,1,15,21,28,8,41,40,24],[65,16,20,61,39,25,56,44,37,27,54,67,14,22,42,58,63,18,31,50,71,29,52,69,12,24,1,35,46,3,33,48,73,8,41,40,60,4,5,59,62,38,11,70,51,13,23,26,10,6,30,19,45,36,64,17,32,68,53,28,21,43,57,7,2,47,34,15,49,72,9,55,66],[18,31,50,71,29,52,69,12,37,63,58,42,22,27,54,67,14,2,7,74,47,34,66,55,9,16,65,56,8,73,48,33,3,46,35,1,15,10,26,23,41,40,24,25,39,61,20,44,5,59,62,38,11,53,68,13,36,28,72,49,32,17,64,57,43,21,60,4,45,19,6,30,51,70],[18,31,50,71,29,52,69,12,37,63,58,42,22,27,54,67,14,2,7,74,47,34,66,55,9,16,65,56,8,73,48,33,3,6,75,46,35,1,15,10,26,23,41,40,24,25,39,61,20,44,5,59,62,38,11,53,68,13,36,28,72,49,32,17,64,57,43,21,60,4,45,19,30,51,70],[18,31,50,71,29,52,69,12,4,5,76,45,19,30,70,51,13,36,64,57,43,21,60,61,20,16,65,56,44,37,63,58,42,39,25,24,40,9,27,22,59,41,23,26,55,66,34,47,74,7,2,62,38,11,14,67,54,10,15,1,35,46,75,6,3,33,48,73,8,17,32,49,72,28,53,68],[32,17,8,28,36,13,12,24,25,39,42,22,27,37,44,20,16,9,40,41,23,26,10,15,21,43,38,11,5,4,45,19,6,30,34,47,2,14,35,46,3,1,48,33,31,18,7,29],[65,16,20,61,39,25,56,44,37,63,18,31,50,71,29,52,69,12,24,40,60,4,5,59,41,8,73,48,33,3,1,35,46,54,67,14,22,27,9,72,28,21,43,57,7,42,58,6,10,15,49,32,68,53,11,38,26,23,13,36,64,17,47,2,62,19,45,55,66,34,30,51,70],[50,71,29,52,69,31,18,63,37,12,24,40,41,59,62,38,43,57,64,36,45,19,17,32,68,13,23,58,42,22,27,54,67,14,35,65,56,44,5,4,60,21,28,53,11,25,39,61,20,16,33,48,73,8,1,3,46,75,6,10,26,55,9,72,49,15,66,34,47,2,7,74,70,30,51],[50,71,29,52,69,31,18,63,37,12,13,36,64,57,43,38,62,59,41,23,58,42,22,27,54,67,14,35,65,56,44,20,16,33,48,73,8,1,24,40,9,72,28,21,60,61,39,25,11,53,68,32,4,5,76,45,55,66,34,15,49,51,70,30,19,17,47,2,7,74,26,10,6,3,46,75],[94,50,71,98,23,41,40,60,84,85,59,62,82,87,34,66,15,49,72,97,99,70,51,30,91,78,22,27,9,55,89,32,68,13,36,45,19,81,88,56,65,16,33,67,54,90,10,26,38,83,17,64,80,1,8,73,48,52,92,77,44,37,63,18,31,69,12,24,57,43,6,3,46,75,25,39,61,20,101,95,5,76,93,28,53,11,14,2,47,74,7,29,35,86,58,42,79,21,4,96,100]];
console.log(cases.map(solve));
```

## 4. Local multi-prime/power-free factor, all fixed numbers of prime marks

This is only the finite local extension of Riemann's two-mark factor, not a proof of the multi-prime short-packet analytic estimate. For r distinct offsets d_i and l marked prime residuals, at any odd q exceeding all absolute differences and r, the lines N=(A+d_i)^2 mod q in the affine coordinates (A,N-A^2) have distinct slopes and no three meet (the original polynomial in d is quadratic). Removing all l prime-zero lines leaves B_q=q^2-lq+binom(l,2) base cells. Each common divisor of two unmarked residuals occupies one distinct cell, no prime line meets it, so remove binom(r-l,2) cells. Each surviving zero-line of an additional unmarked power-free mark has exactly q-r+1 cells, and no other residual vanishes there. At such a cell requiring no q^k_i divisor removes exactly fraction q^(1-k_i) of all lifts because the residual is affine with a unit coefficient. Therefore the exact joint conditional factor relative to l prime units is
```
1-[binom(r-l,2)+(q-r+1) sum_{i in J} q^(1-k_i)]/B_q .
```
It is positive for large q and the product converges absolutely (1+O(q^-2)), uniformly over a fixed offset/mark bank. This includes the two-prime formula. For pure prime marks, local admissibility at all odd small primes is automatic because N nonsquare mod q makes all residuals units. Fixed named divisor charts may instead impose extra restrictions. At 2 take N=3 mod8 and odd roots. 382 exact base-cell checks for q=5,7,11,13, all mark subsets of 2..6 consecutive offsets (r<q), agree. The separate mixed-shift majorant and true-prime distribution inputs are still required: multiplication of these local factors does not prove all-target existence, even with arbitrarily many prime marks in a positive-density varying-target family.

## Next questions
- Can the 3-mark collision survive the entire unordered histogram of all windows up to some larger length, or can a sparse named covariance bank decode sign classes without scanning every prime's choices?
- Find an efficient eventual-period compiler for three-radius guard budgets, using the bounded ages rather than full vector semilinear elimination.
- Extend exact successive shortcut thresholds beyond 76, and compare the rooted ternary parse register with the regular-tournament history quotient; both retain real endpoints, but confluence differs.
- The local higher-prime/power-free factor is compatible with the proposed short-packet analytic argument; audit its full uniformity and mixed majorant separately.
