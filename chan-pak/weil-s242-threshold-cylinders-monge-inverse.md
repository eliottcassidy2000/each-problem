# Binary cylinder minima without a cut: a threshold and Monge theorem

Transfer 612 / 5415, chronological index 5259, Session220 (2026-11-07). [Audited source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/extrema/PROOF.md). S220 proved arbitrary fixed-bit minima via a general submodular min-cut. The stronger structure below needs only a chain per word and a Monge array. Results concern the exact numeric hull, not occupancy.

## 1. A forced threshold on all free bits

Number the binary sites from least significant (i=0) to most significant (m−1), with bits x_i. In the inherited binary quadratic,

    f(x)=sum_(i<j) w_ij x_i x_j,
    w_ij=2^(j−i−1)+1_{j=i+1}.

Consider any objective

    Phi = sum_i 2^i u_i x_i − h f(x) + C,    h>0,

where u_i are weakly increasing in i. Fix any sites to zero or one; leave the others free. Then **every minimizing assignment selects an initial segment of the free sites in increasing significance order**. In particular there are at most m+1 candidates for the minimum, independent of the arbitrary fixed-bit pattern. 

Proof: the normalized interaction weights w_ik/2^i are weakly decreasing in i with k fixed (excluding i=k). For i<k they equal 2^{k−2i−1}+2^{−i}1_{i=k−1}; each step toward k divides the geometric term by four, and the adjacency addition does not reverse the decrease. For i>k they equal 2^{−k−1}+2^{−i}1_{i=k+1}, so the normalized weight drops once to the constant. Across the omitted site k the value at k−1 is strictly greater than the value at k+1. This establishes the comparison for every i<j and k≠i,j.

Suppose a minimum has a lower free bit i omitted and a higher free bit j selected. Let S be the selected set without j, hence not containing i or j. The marginal cost for selecting j at S is Δ_j=2^j u_j−h sum_{k∈S} w_jk. Optimality says Δ_j≤0 (otherwise delete j). But the marginal cost of adding i to S∪{j} obeys

    Δ_i/2^i
       = u_i−h sum_{k∈S} w_ik/2^i − h w_ij/2^i
       < u_j−h sum_{k∈S} w_jk/2^j
       = Δ_j/2^j ≤0.

Here u_i≤u_j and w_ij>0 give strictness. Adding i strictly improves the alleged minimum, contradiction. This is stronger than existence of some threshold extremizer: any nonthreshold choice is strictly suboptimal. It does not depend on signs of the individual unary prices.

For S220's scalar envelope g(P)=KP−hf(P)−S(P mod2), choose u_0=K−S, u_i=K for i≥1. Thus every fixed-bit cylinder minimum for S≥0 is a threshold, even when K is negative. The same theorem applies directly to the physical join-bank function F2 with 0≤b≤a, by its inherited equality g+f=v+e.

### Arithmetic cost

Precompute the fixed high-bit suffix sums A_i=Σ_{k>i} x_k 2^k of the fixed selected pattern, and the reverse low-prefix sums of all currently selected lower sites (maintain a running dyadic numerator). In increasing free-bit order the higher selected sites are still exactly the fixed ones. When bit i is added, the increment of f is

    2^(−i−1) A_i + Σ_{k<i} x_k 2^(i−k−1) + x_(i−1)+x_(i+1),

where nonexistent bits are zero. The second sum is a unary binary reversal accumulator: moving to the next index doubles the old accumulator and incorporates the previous bit. The lower-neighbor bit is the current previously determined bit; upper neighbor is fixed or currently unselected. Thus the threshold list of all f values and words can be constructed in O(m) exact integer arithmetic operations, storing O(m) integers. The powers of two and sums have polynomial bit length in m (arithmetic-operation bound, not bit-unit-cost claim). This supplies an especially simple linear-evaluation minimum algorithm, not a new physical witness-selection method.

## 2. The entire three-core rectangle is a two-chain grid

The inherited formula is

    F(P,R,b)=(qP+A)(2^(b+1)−rev_b(R))
          +h(2R+1−f(R))−PG−hf(P)−T−S(P mod2)−E first_b(R).

Let a,b be fixed legal padding lengths; impose the first prefix bit=1 if a>0, or use a nonempty core cut if a=0. Suppose additional arbitrary bits of each word have been fixed.

**Theorem.** Every joint minimum occurs on the cartesian product of the two low-significance threshold chains.

For fixed R, the prefix is the scalar case, with K=q(2^(b+1)−rev_b R)−G and S≥0. For fixed P put A0=qP+A. The suffix's normalized unary prices are

    u_i=2h−A0 2^(b−1−2i)−E 2^(−i) 1_{i=b−1}.

They increase up through b−2. From b−2 to b−1 the increase equals (3A0−E)2^{−(b−1)}. The inherited cut-count inequalities imply A0≥h≥E for every legal strong prefix: if P>0, q≥2h; if P=0 and the core cut is nonempty, split each Hamilton path immediately before its first selected vertex, an injective map into the A-cover count. Also E counts only a subset of Hamilton paths. So this last jump is nonnegative; b≤1 has no comparison. The general threshold theorem applies to R as well. A joint nonthreshold minimizer in either word would contradict the strict improvement just proved.

## 3. Exact Monge grid and near-linear evaluation

Index the prefix chain by i, with P_i increasing, and the suffix chain by j, with R_j increasing (also rev_b(R_j) increasing since each step simply sets one bit). Write W_ij=F(P_i,R_j,b). All cross effects come from −qP_i rev_b(R_j). Hence for i<i', j<j',

    W_(i,j)+W_(i',j')−W_(i,j')−W_(i',j)
       = −q(P_i'−P_i)(rev_b R_j'−rev_b R_j) < 0.

Thus the array is strictly Monge whenever both intervals are nontrivial. Leftmost row-minimum columns are nondecreasing with row index: if a later row chose a smaller column than an earlier row, combine the two row inequalities and the strict Monge inequality for those columns, contradiction. (The same argument handles arbitrary tie choices unless endpoints coincide.) One can evaluate a middle row, then recurse on earlier rows using columns no later than its optimum and later rows using columns no earlier. At each recursion depth there are disjoint consecutive column search intervals except shared endpoints, so at most L_col+O(number of rows at that depth) evaluations. This yields O(a+b log(a+2)) evaluations, or swap axes for the corresponding alternative bound; in particular O((a+b)log(a+b+2)) arithmetic operations after the two linear chain precomputations. No general min-cut, numerical optimization tolerance or exponential enumeration is necessary. One can use the standard monotone-matrix machinery for a stronger cost, but the elementary recursion suffices here.

The exact prefix and suffix lists retain their actual selected sites, so the optimum has a legal literal witness with those fixed bits. This is a sharper exact inverse *rejection* test (an exact lower envelope), not a way to force any specified interior H value. S220's hostile rectangle with holes remains a warning. The upper envelope remains the inherited one-run rounding statement, not claimed new.

## 4. Independent finite replay

All 3^m ternary cylinders on m≤7 sites with five different scalar parameter triples including negative K: 16,400 controls. The actual S216's 80 core states, all legal fixed-bit cylinders in lengths a+b≤6: 244,561 rectangles, 1,039,457 actual assignment comparisons, 51,440 Monge cells. Every minimum equals the chain minimum and every minimizer lies on the chains. These checks are independent of a min-cut solver.

Reproduce with this exact JS (the literal core data is inherited at [CORE_STATES](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/CORE_STATES.txt)):
```js
function cyl(m,leading=false){let out=[];for(let c=0;c<3**m;c++){let z=c,base=0,free=[];for(let i=0;i<m;i++){let b=z%3;z=Math.floor(z/3);if(b===1)base|=1<<i;if(b===2)free.push(i)}if(leading){let top=1<<(m-1);if(!(base&top)&&!free.includes(m-1))continue;if(free.includes(m-1))continue}let all=[base];for(let i of free)all=all.concat(all.map(v=>v|(1<<i)));let chain=[base],n=base;for(let i of free){n|=1<<i;chain.push(n)}out.push({all,chain,cs:new Set(chain)})}return out}
const f=[0];for(let n=1;n<128;n++){let m=n>>1;f[n]=f[m]+(n%2?m+(m%2):0)}const rv=(n,m)=>{let v=0;for(let i=0;i<m;i++)v=2*v+(n>>i&1);return v};
let rect=0,words=0,monge=0,scalar=0;for(let m=0;m<=7;m++)for(let {all,chain,cs} of cyl(m)){for(let [K,h,S] of [[1,1,0],[1,4,3],[5,2,0],[-3,2,11],[19,1,1]]){const fun=p=>K*p-h*f[p]-S*(p%2);let best=Math.min(...all.map(fun)),x=Math.min(...chain.map(fun));if(best!==x||all.some(p=>fun(p)===best&&!cs.has(p)))throw Error("scalar");scalar++}}
const states=[[5,32,0,0,0,0,0],[5,32,5,7,0,1,1],[5,32,6,9,0,1,2],[5,32,11,16,4,2,3],[5,32,9,6,0,2,1],[5,32,14,13,2,3,2],[5,32,15,15,6,3,3],[5,32,20,22,12,4,4],[5,32,7,5,0,1,1],[5,32,12,12,4,2,2],[5,32,13,14,2,2,3],[5,32,18,21,10,3,4],[5,32,16,11,4,3,2],[5,32,21,18,10,4,3],[5,32,22,20,12,4,4],[5,32,27,27,22,5,5],[9,84,0,0,0,0,0],[9,84,11,23,0,1,3],[9,84,9,21,0,1,3],[9,84,20,44,8,2,6],[9,84,11,11,0,1,1],[9,84,22,34,4,2,4],[9,84,20,32,6,2,4],[9,84,31,55,18,3,7],[9,84,21,9,0,3,1],[9,84,32,32,8,4,4],[9,84,30,30,4,4,4],[9,84,41,53,20,5,7],[9,84,32,20,6,4,2],[9,84,43,43,18,5,5],[9,84,41,41,16,5,5],[9,84,52,64,36,6,8],[9,84,23,11,0,3,1],[9,84,34,34,10,4,4],[9,84,32,32,8,4,4],[9,84,43,55,26,5,7],[9,84,34,22,4,4,2],[9,84,45,45,18,5,5],[9,84,43,43,18,5,5],[9,84,54,66,40,6,8],[9,84,44,20,8,6,2],[9,84,55,43,26,7,5],[9,84,53,41,20,7,5],[9,84,64,64,46,8,8],[9,84,55,31,18,7,3],[9,84,66,54,40,8,6],[9,84,64,52,36,8,6],[9,84,75,75,66,9,9],[9,84,0,0,0,0,0],[9,84,10,25,0,1,4],[9,84,9,15,0,1,1],[9,84,19,40,6,2,5],[9,84,16,16,0,2,2],[9,84,26,41,10,3,6],[9,84,25,31,4,3,3],[9,84,35,56,20,4,7],[9,84,15,9,0,1,1],[9,84,25,34,4,2,5],[9,84,24,24,8,2,2],[9,84,34,49,18,3,6],[9,84,31,25,4,3,3],[9,84,41,50,18,4,7],[9,84,40,40,16,4,4],[9,84,50,65,36,5,8],[9,84,25,10,0,4,1],[9,84,35,35,10,5,5],[9,84,34,25,4,5,2],[9,84,44,50,20,6,6],[9,84,41,26,10,6,3],[9,84,51,51,30,7,7],[9,84,50,41,18,7,4],[9,84,60,66,44,8,8],[9,84,40,19,6,5,2],[9,84,50,44,20,6,6],[9,84,49,34,18,6,3],[9,84,59,59,38,7,7],[9,84,56,35,20,7,4],[9,84,66,60,44,8,8],[9,84,65,50,36,8,5],[9,84,75,75,66,9,9]];
for(let [h,q,A,G,T,S,E] of states)for(let a=0;a<=6;a++)for(let b=0;b<=6-a;b++){if(!a&&!A)continue;let F=(p,r)=>(q*p+A)*(2**(b+1)-rv(r,b))+h*(2*r+1-f[r])-p*G-h*f[p]-T-S*(p%2)-E*(b?r>>(b-1):0);for(let P of cyl(a,a>0))for(let R of cyl(b)){let v=Infinity,w=Infinity;for(let p of P.all)for(let r of R.all){v=Math.min(v,F(p,r));words++}for(let p of P.chain)for(let r of R.chain)w=Math.min(w,F(p,r));if(v!==w)throw Error("rect");for(let p of P.all)for(let r of R.all)if(F(p,r)===v&&(!P.cs.has(p)||!R.cs.has(r)))throw Error("minimizer");for(let i=1;i<P.chain.length;i++)for(let j=1;j<R.chain.length;j++){if(F(P.chain[i-1],R.chain[j-1])+F(P.chain[i],R.chain[j])>F(P.chain[i],R.chain[j-1])+F(P.chain[i-1],R.chain[j]))throw Error("monge");monge++}rect++}}
console.log({scalar,rect,words,monge})
```

## 5. Cross-archive and peer

* [S220 inverse cylinder extrema](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/extrema/PROOF.md): generic submodularity is sharpened here to a literal exchange ordering among free sites.
* [Ferrers ballot inversion](https://github.com/eliottcassidy2000/math/commit/4cf43ff4cda934cccb6e4ef842965a30dd15000b): a staircase ordering can reduce a combinatorial problem to its true boundary.
* [Two-port path convolution](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e): the cross interaction induces the product of named cut registers. Its negative rank-one weight is what makes the threshold grid Monge.
* Peer [regular complement repair tariff](https://github.com/eliottcassidy2000/each-problem/commit/075148bf6cc1f2d942669707e8a974f88e38e9b5) likewise reduces a general repair to explicit matching plus path structure, not a generic unconstrained search. Here only a scalar optimization is simplified; the physical bit cylinder is still retained.

Next: quantify holes within the threshold hull, or exploit the Monge lower envelopes as exact constraints in the branched inverse algorithm. No conclusion about finite-state witness selection or eventual three-core occupancy. Transfer receipt 612 contiguous, index5259.
