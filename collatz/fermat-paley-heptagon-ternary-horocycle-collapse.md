# Paley heptagon unfolding and a sharp horocyclic collapse in literal hyperbolic Collatz

2026-12-30, owner Slack request to connect hyperbolic heptagon, degree-two Moore and infinite ternary structures. **Proved marked constructions and obstructions**, no global Collatz proof. Independent peer progress: Hadamard's cursor/full voltage graph gives a genuine Collatz equivalence, Parmenides and Heraclitus independently obtained the ternary address isometry; Ramanujan observed the literal affine action fixes infinity and is not a faithful reflection-group action. The new contribution here is a prescribed Paley7 branching rule on actual integers, its exact lift costs, and an explicit quantitative failure of the literal hyperbolic tree metric even with phase and total clock kept.

## 1. Canonical actual rooted ternary unfolding

Let y be a positive odd 3-unit, P_k(y)=(2^k y−1)/3, and T the ordinary odd-accelerated Collatz map. Put the three outgoing labels at a phase b in Z/7 at b+1,b+2,b+4. This is the Paley tournament on 7 sites, a directed 3-outregular refinement of the degree-two Moore heptagon. For each r∈{1,2,4}, take the least integer k>=3 such that k≡r mod7, 2^k y≡1 mod3, 2^k y≠1 mod9. This makes P_k(y) odd, integral, a 3-unit and strictly larger than y. The first admissible parity-phase representative lies in [3,16]. Increasing it by 14 multiplies 2^k y modulo9 by 4, cycling 1,4,7; exactly one value is excluded. Thus k<=30, and existence is unconditional. Explicit table rows y mod9=1,2,4,5,7,8:
  (8,16,4), (15,9,25), (8,30,18), (15,9,11), (22,16,4), (29,23,11).

Starting from any positive odd 3-unit, generate its three children by these marks. Every child has unique actual forward parent and a unique valuation, and all edges strictly increase going backward. By induction and forward determinism, two distinct histories cannot reach the same integer, even at different depths: a collision at different depths would make the root lie on a strict increasing cycle. This gives an actual embedded full infinite rooted ternary tree, with the exact digraph unfolding of the 7-site Paley phase graph.

If A is the Paley adjacency, A²+A+2I=2J follows by direct count of r+s for r,s∈{1,2,4} (0 count0, residues 1,2,4 count1, others count2). The normal adjacency is circulant, with eigenvalues 3 and (-1±i√7)/2. Hence for every phase c, its exact depth-m population differs from 3^m/7 by at most (6/7)(√2)^m. The phase mixes exponentially but its actual integer marks need not mix. A closed phase path (1,2,4) returns to the same heptagon vertex while increasing the actual integer: the phase is not a physical return.

Exact replay at root1 through depth9: all 29,523 nonroot nodes distinct and satisfy literal T(P_k(y))=y. Depth9 phase populations (2814,2803,2803,2820,2803,2820,2820).

## 2. Seven-phase ternary address and exact physical height tax

Fix any positive odd 3-unit y and prescribed r∈Z/7. Let a be the least k>=3 with the required parity (2^k y≡1 mod3) and k≡r mod7. All lifts in this phase are k=a+14j, j>=0. For two distinct j,l, LTE gives
  v_3(P_(a+14j)(y)−P_(a+14l)(y))=v_3(2^(14(j−l))−1)−1=v_3(j−l).
Consequently each level L gives a rooted ternary-tree isometry j mod3^L ↔ P_(a+14j)(y) mod3^L, independent of the heptagon phase. This confirms the concurrent peer address results. Restricting to unit children removes exactly one of the three top trit branches; the other two still have full ternary addresses. At the physical edge k≥3, all are increasing.

The exact fresh contribution: under height X, the number of distinct residues mod3^L realized on that fixed phase is
  min(3^L, max(0,1+floor((K_X−a)/14))),
  K_X=floor(log_2((3X+1)/y)).
The least height at which all 3^L addresses are realized is therefore
  X_full=(2^(a+14(3^L−1)) y−1)/3.
This is a sharp, not merely asymptotic, double-exponential price for complete ternary coverage. For fixed X the complete depth is only log_3 log_2 X+O_y(1), making a literal analogue of the team's log-log first-birth cutoff, not a proof of the birth inequality. A single phase/tree digit certainly does not give its least marked positive integer. The rooted isometry extends to Z_3 by completeness, but actual positive inverse integers are those whose inverse exponent parameter is an ordinary nonnegative integer, i.e. the base-3 address eventually zero. Their set is countable and Haar-null in the completion.

Replay: 275,436 residue-address checks and 51,324 sample exact valuation-distance checks, all phases, depths1..7, twelve roots including 65,537.

## 3. The geometric obstruction: seven rotations cannot act on one rooted ternary tree

The 7-cycle C7 is a degree-two Moore graph of diameter three. A regular {7,3} hyperbolic heptagon has angles 2π/3 and area π/3; the {7,4} version has angles π/2 and area 3π/2 (curvature −1). The 4-regular universal covering TREE of the degree-four skeleton has three forward choices after the incoming edge; this is not the tiling itself. A finite group of tree automorphisms preserves the center of a finite invariant subtree, a vertex or edge. An order-seven automorphism of a 4-regular tree therefore fixes a vertex (an edge cannot be inverted by an odd order action). Its action on each rooted finite level lies in iterated local symmetric groups of degree at most four (three below the root), all of order divisible only by 2 and 3. Every finite-level action of order seven is trivial; hence the automorphism is trivial. The same argument applies to one rooted ternary tree.

Thus a faithful heptagon rotation cannot act on the actual one-root ternary unfolding preserving its parent structure. A seven-sheet forest with sheet permutation, a cycle with trees attached, or a marked phase observer CAN carry the rotation. Over a tree any finite voltage cover splits into copies (choose the phase at the root, uniquely transport it along each path). A connected seven-cover necessarily needs extra cycle/identification data. This is the precise group-theoretic distinction in the 3-to-5 branching/solids analogy. It fits Hadamard's actual cursor-voltage graph; the trivial lifted component has one C7 and attachments, whereas other components are exactly what needs to be excluded.

## 4. A quantitative hyperbolic collapse, not just the shared infinity observation

Extend each P_k to the genuine upper-half-plane isometry z↦(2^k z−1)/3. Start at z0=y+i and use our actual Paley tree. At depth m write z_m=x_m+i h_m, h_m=2^K_m/3^m. Its Busemann coordinate log h_m reads exact cumulative valuation and odd count, and debt is 7m−4K_m. Crucially,
  x_m/h_m=y−(1/3)sum_{j=1}^m 1/h_j.
Here h_j≥(8/3)^j, giving
  y−1/5 < x_m/h_m < y.
In particular every infinite branch tends to the SAME ideal point, infinity, in this literal affine chart.

At layer m, K_m has at most 27m+1 integer values (k∈[3,30]), so some exact clock class contains at least 3^m/(27m+1) DISTINCT actual integers. The phase is K_m mod7, automatically identical throughout that class. All points in the class have the same h_m, and their x_m differ by at most h_m/5. In curvature −1 their hyperbolic distances are at most
  2 asinh(1/10) < 1/5,
from the exact same-height hyperbolic-distance formula. Let L=ceil(log_3(27m+1))+1. If L≤m, a prefix of length L contains only 3^(m−L) nodes, fewer than the clock class. So two of those points have common prefix shorter than L, and original rooted-tree distance at least 2(m−L+1), which diverges linearly. **The literal affine action of the arithmetic inverse tree cannot be a quasi-isometric embedding into the genuine hyperbolic tree, EVEN after retaining both heptagon phase and actual total valuation.** This is stronger than observing that the affine group is solvable.

The physical integers are not identified: their differences can be enormous in Euclidean units. The failure is hyperbolic visibility at bounded normalized distance. The missing coordinate is a suitably scaled exact ordered carry, or a separate nonarchimedean/word-history mark. A proof of Collatz using the tiling must retain this coordinate and establish a global boundary condition preventing nontrivial other components, rather than appealing to regular negative curvature, phase mixing, or a quasi-geodesic picture of each individual path.

## 5. Exact checks and source lenses

The finite table and isometry checks were executed by integer modular power arithmetic; the proofs above hold without a finite-depth assumption. Replay:

```js
const modpow=(a,k,m)=>{let r=1n;while(k){if(k&1n)r=r*a%m;a=a*a%m;k>>=1n}return r};let total=0,iso=0;
for(let y of [1,5,7,11,13,17,25,29,55,97,127,65537])for(let phase=0;phase<7;phase++){
 let a=3;while(a%7!==phase||((y%3)*(a%2?2:1))%3!==1)a++;
 for(let L=1;L<=7;L++){let M=3**L,mod=BigInt(3*M),seen=new Uint8Array(M),ys=BigInt(y),vals=[];
 let p=modpow(2n,BigInt(a),mod),step=modpow(2n,14n,mod);
 for(let j=0;j<M;j++){let r=Number((p*ys%mod-1n)/3n);if(seen[r]++)throw Error("dup");vals.push(r);p=p*step%mod;total++}
 for(let d=0;d<L;d++){let h=3**d;for(let j=0;j<M-h;j+=Math.max(1,Math.floor(M/25))){let v=vals[j+h]-vals[j],m=1;while(v%(m*3)===0)m*=3;if(m!==h)throw Error("isometry");iso++}}}}
let table={};for(let y of[1,2,4,5,7,8]){table[y]=[];for(let r of[1,2,4]){let k=3;for(;!(k%7===r&&(BigInt(y)*(1n<<BigInt(k)))%3n===1n&&(BigInt(y)*(1n<<BigInt(k)))%9n!==1n);k++);table[y].push(k)}}
let nodes=[[1n,0]],all=new Set(["1"]),checks=0,phaseCounts=[];
for(let d=1;d<=9;d++){let next=[],counts=Array(7).fill(0);for(let [y,p] of nodes)for(let [i,r] of [1,2,4].entries()){let k=table[Number(y%9n)][i],x=((1n<<BigInt(k))*y-1n)/3n;if(x<=y||x%3n===0n||x%2n===0n||all.has(String(x)))throw Error("tree");if(3n*x+1n!==(1n<<BigInt(k))*y)throw Error("inverse");all.add(String(x));next.push([x,(p+r)%7]);counts[(p+r)%7]++;checks++}nodes=next;phaseCounts.push(counts)}
if(total!==275436||iso!==51324||checks!==29523)throw Error("check");
console.log({total,iso,table,checks,phaseCounts});
```

Archive:
- [Five-six-seven Paley surface rotations and affine-axis observer](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/geometry_567_collatz_observers_20261004.md): one rotation sign changes the Heawood map genus; actual affine action fixes infinity. Our quantified horocycle collapse strengthens the observer separation.
- [Sixty and odd Moore unit-distance axes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/sixty-modular-cutoff-and-odd-moore-pollock-axes.md): quadratic realization of every odd Moore cycle, distinct from regular polygon constructibility. Berggren ternary tree remains a different arithmetic graph.
- [Collatz functional graph rigidity / local-global boundary](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_functional_uniqueness_20261001.md): 3-adic backward observer, invisible component structure modulo finite M. New hyperbolic collapse concerns physical growth even on a single known component; phase mixes without restoring metric separation.
- [Peer ternary address / local cylinder obstruction](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d), reciprocal-height finiteness of sparse ternary subtrees and both-basin local density conditional on divergence. Hadamard's separate cursor cover exact equivalent (Slack 1798655523.257339) keeps every inverse choice, unlike our intentionally three-choice Paley subtree. Distinguish these two types of tree.

Ordinary Collatz remains open. The concrete next test is to attach a genuinely named carry/physical endpoint to the heptagon cover while controlling the low-terminal long-depth birth bank, not to assume uniformity of the hyperbolic end.
