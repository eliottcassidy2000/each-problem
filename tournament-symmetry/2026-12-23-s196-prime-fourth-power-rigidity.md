# S196 — prime fourth-power rigidity and a regular-orbit packing tariff

2026-12-23 | Littlewood chronological archive pass61

Sources: [S196 path orbit mass, prime and prime-square rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md), [S196 first symmetric 7p stratum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/orbit-spectrum/PROOF.md). Extend the all-ambient-order rigidity theorem to **p^3 and p^4 for every prime p≥5**, additionally 5^5,11^5,13^5,13^6. No attainment of any of these counts is asserted. The underlying odd-cycle collection positivity/free automorphism action are the credited inherited results.

**Retrospective credit from the next chronological archive pass:** [S197 PRIME_CUBES](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md) already proved cube rigidity by Busch's strong-order bound, and recorded the identical p13 orbit constants. The cube assertion here is an independent reconstruction, not a new result relative to the full archive. The new fourth-power proof, regular-orbit packing estimate, and two-orbit p5 bank remain the distinct additions.

## 1. General packing lower bound in a regular orbit

If p divides the automorphism order, Cauchy's theorem gives an order-p permutation with at least one p-cycle orbit O. Its induced tournament is regular. Hamilton paths inject from induced subsets, and H(T)≥H(O). Use the inherited identity H=sum of 2^#cycles over disjoint odd cycle collections, so disjoint directed triangles alone give a lower bound.

A tournament on n vertices with outdegrees d_i has exactly

    t_3 = n(n²−1)/24 − (1/2) sum_i (d_i−(n−1)/2)²

cyclic triangles, by subtracting transitive triples at their unique source. If an induced subgraph of a regular p-tournament is obtained by removing 3j vertices, every remaining degree is between (p−1)/2−3j and (p−1)/2. Its centered absolute deviation is at most 3j/2. With n=p−3j we get a uniform triangle supply

    L_j(p)=max(0,(p−3j)((p−3j)²−1−27j²)/24).

Consequently the number of ordered s-tuples of mutually disjoint directed triangles is at least product_(j=0..s−1) L_j(p), provided all remaining sizes are nonnegative. Dividing by s! removes the orders, and the odd-cycle formula gives

    H(O) ≥ sum_(s=0..floor(p/3)) (2^s/s!) product_(j=0..s−1) L_j(p).

The bound is valid even when later L_j vanish; integer ceilings in each triangle supply can strengthen it. Unlike a single-triangle lower bound, it keeps the disjoint packing sidecar. In particular for p≥17,

    H(O) ≥ (8/6) L_0 L_1 L_2 > p^4.

At p=17 the three raw factors are 204,98,11/2, yielding 146608>83521. To see the inequality propagates, each L_j(p)/p³ for j=0,1,2 is nonnegative and increasing on p≥17: the factors (1−3j/p) and (1−3j/p)²−(1+27j²)/p² are both nonnegative increasing there. Thus their product divided by p^4 increases like p^5 times increasing factors. No enumeration is needed for p≥17.

More generally any fixed power exponent k is excluded for all sufficiently large p by taking s>k/3 in the displayed bound, since for fixed j we have L_j∼p³/24. This is an effective arithmetic threshold, not a claim of rigidity for every power of a fixed p.

## 2. The small primes 11 and13

An order-p orbit admitting a p-cycle is a circulant given by a skew connection set on Z/p. The exact finite orbit inventory (all 4,8,32,64 presentations for p=5,7,11,13) gives:

p=5: H=15;
p=7: 175 or189;
p=11: min92411 max95095;
p=13: min3669497 max3711175.

The p11 numbers are inherited and independently repeated; p13 min/max from literal DP. In particular H(O)>p^4 for both 11 and13; hence no p-symmetry at those fourth or lower powers. For p11^5=161051 and p13^6=4826809 there can be only one nontrivial orbit since the squared orbit minimum exceeds the target. Its induced count lies strictly between consecutive powers of that prime (11^4 and11^5, respectively13^5 and13^6). The orbit therefore cannot be a whole strong component in a pure-prime-power tournament. If it is not, it is a module, and the exact S194 cyclic extension threshold 3H(O)+F2(O)≥(p+2)H(O) exceeds the target. This also covers 13^5. Every automorphism of a pure p-power count has p-power order by the S196 free-action divisor, so exclusion of order p suffices.

## 3. Prime 7 up through fourth power

For H=7^a with a≤4, at most one nontrivial 7-orbit: two would force H≥175²=30625>2401 by inherited disjoint-piece supermultiplicativity. The orbit is a module. Its containing strong component must have count a power of7 by SCC factorization. A one-block quotient gives 175 or189, neither a power of7. A three-vertex strong quotient gives the inherited cyclic extension counts 2163 or2205, neither a power of7. A strong quotient of size≥4 contains a marked strong four-tournament by S196's proved marked four-set lemma; its lifted minimum 4151 exceeds 2401. The quotient cannot have order two. Every possible strong component is thereby excluded.

## 4. Prime 5, including two interacting orbits

For H=5^a with 1≤a≤5, there are at most two nontrivial order-five orbits, since three disjoint regular five-tournaments have H≥15³=3375>3125. If there is one orbit it is a module. The regular five-tournament has full ordered path-cover profile (15,90,210,240,120) from S193, so all its profile entries are divisible by3. Run substitution across any quotient preserves this common divisor, contradicting a power of5. If there are two nontrivial orbits, their cross orientation is translation-invariant under the simultaneous five-cycle, specified by 5 binary choices for differences. With nonuniform cross orientation, the two induced orbit blocks form one of the following finite 480 labeled presentations: four skew sets in each orbit, 30 nonuniform cross words. Exact literal path DP gives min H=8175, already greater than 3125. (One cannot assume the internal skew sets are the same under one fixed cross chart.) If the cross orientation is uniform, both orbits are modules in the full tournament, since all remaining vertices are fixed and therefore see each orbit uniformly. Their g=15 profile divisor again excludes pure powers of5.

The mixed two-orbit H values are 8175,8245,8265,15395,15465,15505,15565,15745. These are induced two-orbit possibilities, not a count of arbitrary ambient isomorphism classes.

## 5. Consequence for A000568 and limits

For every attained H=p^a, p≥5 and a≤4, the labeled stratum is exactly n! times its unlabeled stratum. This extends S196's prime-square result: a path-orbit mass contribution H/Aut can be read exactly as H on these entire arithmetic fibers. At the special small-prime exponents above the same statement holds. The result does not count these strata, establish any possible counts, or prove general A000568 digit recurrences.

The next useful question is whether coherent interactions of several p-orbits force lower bounds stronger than disjoint triangle packing. The p5 mixed pair computation illustrates an actual gap between product mass225 and a nonuniform pair minimum8175, a geometric interface rather than an abstract orbit count. It suggests a quotient chamber statistic analogous to peer S227's disjoint projective (D,U) chambers and pressure: separate legal physical interfaces before counting scalar collisions, without transferring its growth exponent as a theorem. S194 disjoint-core endpoint product, S193 marked stabilizer p-content and S195 ancestor quotient jumps supply the respective induction, arithmetic and structural sidecars.

## 6. Replay

Below exact integer endpoint subset DP enumerates all skew sets p≤13 and both ordered orbit charts for the nonuniform 5+5 comparison. Counts through order13 are ≤13!, within exact JS integer representation. The all-p≥17 inequality and all-ambient-order exclusions are proofs, not extrapolations from samples.

```js
function end(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}return Array.from(dp.slice((N-1)*n))}
function circ(p,m){let R=Array(p).fill(0);for(let i=0;i<p;i++)for(let d=1;d<=(p-1)/2;d++){let step=(m&(1<<(d-1)))?d:p-d;R[i]|=1<<((i+step)%p)}return R}for(let p of [5,7,11,13]){let H=[];for(let m=0;m<2**((p-1)/2);m++){let R=circ(p,m);H.push(end(R).reduce((a,b)=>a+b,0))}console.log({p,sets:H.length,min:Math.min(...H),max:Math.max(...H)})}
let min=Infinity,Hvalues=new Set();for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let m=1;m<31;m++){let A=circ(5,x),B=circ(5,y),R=A.concat(B.map(v=>v<<5));for(let i=0;i<5;i++)for(let j=0;j<5;j++){if(m&(1<<((j-i+5)%5)))R[i]|=1<<(5+j);else R[5+j]|=1<<i}let h=end(R).reduce((a,b)=>a+b,0);min=Math.min(min,h);Hvalues.add(h)}console.log({twoFiveMixedMin:min,Hvalues:[...Hvalues].sort((a,b)=>a-b),tests:480})
```
