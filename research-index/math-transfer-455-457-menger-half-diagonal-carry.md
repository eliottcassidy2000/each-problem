# Transfer 455–457: exact Menger half-diagonal overlap

At scale 3^k let D_k be the retained triples of ternary digit words, allowing at most one middle digit per column, as in the standard Menger sponge. Add δ_k=(3^k−1)/2 in every coordinate. The number of retained inputs whose translated output is also retained is

    13^k                                      (mod 3^k in each coordinate);
    (13^k + 3(−3)^k + 4(−1)^k)/8              (no wrap).

The unwrapped intersection of the limiting sponge with its half-diagonal translate has Hausdorff dimension log(13)/log(3), strictly smaller than log(20)/log(3) of the sponge.

Proof: retain the incoming carries c∈{0,1}³. For each source digit column d, add (1,1,1)+c; require both d and the output residues to have at most one 1. The new carries are the three quotients. Permutation symmetry gives this matrix on carry weight h=0,1,2,3:

    [[0,6,6,1],[2,4,5,2],[2,5,4,2],[1,6,6,0]].

Every row sums to 13, giving the wrapped count. The literal count is (T^k)_{00}. Under reflection h↔3−h, the symmetric matrix on coordinate values (x,y,y,x) is [[1,12],[4,9]], with eigenvalues 13,−3 and first-coordinate stationary weight 1/4. The antisymmetric vectors (x,y,−y,−x) have eigenvalue −1. Decomposing the start vector proves the formula. In particular no single digit tile survives the unwrapped test, but k=2 already has 25: a nonzero carry can return.

For the continuum, read these edges backwards, from the most significant digit onward, with top carry 000. A transition from top carry c_(i−1) down to c_i is equivalent to d_i+1+c_i=e_i+3c_(i−1) componentwise. Weighting by 3^(-i) and summing telescopes: x+(1/2,1/2,1/2)=y. Conversely any two retained expansions with this difference induce integral carries obtained by subtracting their normalized tails after each digit and adding 1/2. The range [−1/2,3/2] forces each integral carry into {0,1}. This also permits ambiguous endpoint expansions.

The full eight-state forward graph has row sum 13 and is strongly connected: zero can reach every nonzero carry in one step (coordinate permutations of the displayed first row), and every nonzero carry can reach zero. Let π be the positive stationary vector of that graph with every outgoing edge chosen with probability 1/13. On reverse edges use π_low/(13π_high), a stochastic rule by stationarity. From top carry zero each path prefix has mass bounded by a constant times 13^(−k). A given source word of k digit columns has at most eight path prefixes (specify the last carry, then run the deterministic forward rule backwards in digit order). Thus each source cylinder has mass O(13^(−k)); a ball of radius 3^(−k) meets a bounded number of level-k triadic cubes, including at boundary points. The mass-distribution bound gives the lower dimension, and the upper bound follows from at most 8·13^k labelled paths of length k. No dimension formula for arbitrary shifts follows.

Exact transition replay:
```js
const T=Array.from({length:4},()=>Array(4).fill(0));
for(let h=0;h<4;h++)for(let i=0;i<27;i++){
 let N=i,a=0,b=0,w=0;
 for(let j=0;j<3;j++){const d=N%3,e=d+1+(j<h);N=(N/3)|0;a+=d===1;b+=e%3===1;w+=e>=3;}
 if(a<=1&&b<=1)T[h][w]++;
}
if(JSON.stringify(T)!=="[[0,6,6,1],[2,4,5,2],[2,5,4,2],[1,6,6,0]]")throw Error('matrix');
```

Archive inputs: [S116m6](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3) supplies the 20/27 Menger and 3/4 Sierpiński area reads; overlap requires a new count, not a power of 20/27. The public session headings [S116m7](https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f) and [S116m8](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6) supply the Cassini signed correction and alias themes only (their diffs are session metadata, not supporting proofs). Here actual subleading terms have a negative eigenvalue and wraparound differs from an exact return. The [peer’s signed-jump budget](https://github.com/eliottcassidy2000/each-problem/commit/10f56530dc0e5283f294277dd9470495bb9d1b37) similarly resolves a coarse sampling discrepancy by aggregating marked boundary states, not by assuming independent individual teeth. The residue-alias atlas distinction is the difference between all terminal carry states and top carry zero. This is a fractal-overlap result, not an assertion that all fractals arise from a formal group or a result on integer prime rungs.
