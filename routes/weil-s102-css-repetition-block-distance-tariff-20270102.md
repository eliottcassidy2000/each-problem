# S102 product-code CSS claims: exact distance and logical-rank tariff

AI-assisted research. Read actual [S102 receipts](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d), [370-line source](https://github.com/eliottcassidy2000/math/blob/3e690a3f5106bb5e24a9c79f8103940ed751c06f/04-computation/practical_applications.py) and [305-line output](https://github.com/eliottcassidy2000/math/blob/3e690a3f5106bb5e24a9c79f8103940ed751c06f/05-knowledge/results/practical_applications.out). They print prospective applications, not benchmark or decoding results. This note tests the stated CSS pipeline purely as a binary linear algebra question.

## Exact theorem for any disjoint repetition blocks

Let w_1,...,w_b be positive integer block lengths. Let C1 be the binary code whose vectors are constant independently on these blocks, so lifting x∈F2^b to a physical vector Lx repeats x_i exactly w_i times. For any nested classical subcode C2=L(D)⊂C1 with D≤F2^b and logical rank k=b−dim D>0, the corresponding CSS distances are EXACTLY

d_X = min_{x∉D} sum_i w_i x_i,
d_Z = min_{0≠y∈D^perp} wt(y).

Proof: the conventional nested CSS quotient distances are min weight in C1\C2 and in C2^perp\C1^perp. The first equality is literal. The map P on physical words summing each block modulo 2 satisfies (Lx)·z=x·Pz. Hence C2^perp=P^(-1)(D^perp), C1^perp=ker P. A physical vector mapping to y requires at least one occupied position per nonzero block, and this bound is attained by choosing one representative. Both exact distance formulas follow.

At any requested quantum distance delta>=1, the constraint d_X>=delta is equivalent to D containing every coordinate axis e_i with w_i<delta. Necessity tests e_i itself. Sufficiency follows because any x supported entirely on these cheap axes lies in D, and a remaining nonzero coordinate of x has weight at least delta. Thus D^perp is supported on exactly the permitted long-block set (possibly a subset). The maximum possible logical rank at distance >=delta is precisely the maximum dimension of a binary linear code on B_delta=#{i:w_i>=delta} bits with ordinary Hamming distance >=delta. This is a complete reduction, not a general CSS bound.

## Consequence for the archived GS product

Assuming its stated product means f independent singleton blocks and p independent equal-coordinate pairs, C1 has length f+2p and dimension f+p. Any proper nested C2 gives d_X<=2, since at least one block generator is outside C2. No nontrivial nested CSS code of this specific form has distance three or greater.

For distance two, all f singleton axes must lie in D. On the p long blocks, D^perp must have no weight-one vector; its dimension is at most p−1, achieved by the even-parity subspace. This optimum is unique on the long-block chart: a hyperplane avoiding all e_i is exactly the even-parity hyperplane. For p>=2 the optimal logical rank is p−1; for p<=1 there is no positive logical rank at distance two. In the source's n=5 example (f,p)=(2,2) this gives at most [[6,1,2]], and at n=7 (3,6) at most [[15,5,2]]. These are exact achievable parameters in this abstract nested chart, not a proof that the source pin-grid labels were correctly encoded, nor a statement about a different outer code, concatenation, or degenerate distance conventions.

The number of k-dimensional long-block duals giving distance >=2 is the exact inclusion-exclusion expression
sum_{j=0}^k (−1)^j binom(p,j) [p−j choose k−j]_2,
using the Gaussian binomial coefficient. Indeed containing a specified j-element subset of coordinate axes is equivalent to a (k−j)-subspace in the quotient by their j-dimensional span. The singleton axes are already excluded from dual support. This counts all distinct subcodes in the marked chart, not just parameter triples.

Other source caveats: a Fano STS has no pairwise-disjoint line parallel class, and three games on a Fano line share players; hence its lines are not simultaneous round-robin rounds. A directed Hamilton path is only locally consistent, not a total order respecting all arcs. The claimed constant information/compression rate conflicts with the elementary entropy bound log2(n!)/binom(n,2)->0; for uniform labeled boards lossless encoding cannot save expected bits below binom(n,2). This note does not implement the proposed hashing or security applications. Label-ascending path evaluations are not generally relabeling-invariant; the earlier S99 receipt already separates the two polynomial definitions.

## Exact replay
Enumerates all marked subspaces of dimension <=5 and all physical words on the corresponding f singleton and p pair blocks; checks both physical quotient distances against the formulas and the optimum.
```js
function pop(x){let k=0;for(;x;x&=x-1)k++;return k}
function spaces(d){let all=new Map([["0",[0]]]),queue=[[0]];for(let A of queue){let s=new Set(A);for(let v=1;v<(1<<d);v++)if(!s.has(v)){let B=A.concat(A.map(x=>x^v)).sort((a,b)=>a-b),key=B.join(",");if(!all.has(key)){all.set(key,B);queue.push(B)}}}return queue}
let tests=0;let rows=[];
for(let f=0;f<=5;f++)for(let p=0;p<=5;p++)if(f+p>0&&f+p<=5){
 let d=f+p,l=f+2*p,basis=Array.from({length:d},(_,i)=>i<f?(1<<i):(3<<(f+2*(i-f)))),C=new Int32Array(1<<d);
 for(let x=0;x<C.length;x++)for(let i=0;i<d;i++)if(x>>i&1)C[x]^=basis[i];
 let maxK=-1,cnt=0;
 for(let B of spaces(d)){let k=d-Math.log2(B.length);if(!k)continue;let Bset=new Set(B);let X=999,Z=999;
 for(let x=1;x<C.length;x++)if(!Bset.has(x))X=Math.min(X,pop(C[x]));for(let y=1;y<(1<<l);y++){if(!basis.some(b=>pop(b&y)%2))continue;if(B.every(x=>pop(C[x]&y)%2===0))Z=Math.min(Z,pop(y));}
 let XX=999,ZZ=999;for(let x=1;x<C.length;x++){if(!Bset.has(x))XX=Math.min(XX,pop(x)+pop(x>>f));if(B.every(b=>pop(b&x)%2===0))ZZ=Math.min(ZZ,pop(x));}
 if(X!==XX||Z!==ZZ||X>2)throw Error("distance");if(Math.min(X,Z)>=2){maxK=Math.max(maxK,k);cnt++;}tests++;
 }
 if(maxK!==(p>=2?p-1:-1))throw Error("optimal rank");rows.push({f,p,maxK,cnt});
}
text({tests,rows});
```
All 2,642 proper nested subcodes agree. For f=0 the number of distance-two positive-rank choices at p=2,3,4,5 is 1,5,25,157, independent of f when the singleton budget is added. This is a strict limitation of the archived product structure, not a no-go theorem for quantum codes generally.