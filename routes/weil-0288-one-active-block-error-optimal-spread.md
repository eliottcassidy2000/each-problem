# S87 transfer 288: exact robust one-active-block identification via spreads

Source [S87 block compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session87_four_vertices_enumeration_20261028/BLOCK_COMPRESSION.md) proves the noiseless one-active-block partial-spread read. Extend it to e adversarial wrong binary measurements, no physical reread, all queries linear fixed in advance.

Let input lie in one of b named binary d-dimensional blocks, with all other blocks zero, and be nonzero. The b blocks are a direct sum in the source. A linear read bank L sends the source to F2^m. Decode the entire unknown vector, not just block or parity. Assume d≥2 and 2≤b≤2^d+1. Write N_2(k,Δ) for the least length of binary linear code of dimension k with minimum nonzero weight ≥Δ.

**Exact theorem: the minimum m is N_2(2d,2e+1).** In particular it does not grow with b within the whole spread range.

Proof: the difference set of permitted nonzero inputs includes every nonzero vector in any two-block sum: mixed pairs arise by taking one nonzero per block; a pure nonzero difference inside a block is the difference of two nonzero vectors there, since d≥2. Thus the restriction of L to any two-block sum must be an injective linear [m,2d,≥2e+1] code (otherwise two radius-e Hamming balls overlap). This is a necessary lower bound. Conversely choose an optimal code C of dimension 2d and identify its message space with F_(2^d)^2. Its 2^d+1 lines form d-dimensional binary subspaces, pairwise intersecting in zero. Assign distinct lines to the b blocks, and map each block linearly onto its assigned line inside C. Any two distinct legal inputs have a nonzero codeword as difference; its weight is at least 2e+1. Nearest permissible word decodes all errors. No claim about arbitrary superpositions: extending the source removes the spread promise.

## Exact all-error order of the K4 / three-plane bank

For d=2, 2≤b≤5, the answer is explicit. Write e=4q+r, 0≤r<4. Then
 m(e)=15q + (4,7,11,14)_r.
This gives 7 reads for one error on the 9-port F64 alphabet, and also on the 15-port five-block alphabet. The lower bound comes from the usual linear residual-code argument: for a code with minimum weight Δ, remove the coordinates of a minimum word of weight Δ. The residual code has dimension k−1, since any independent nonzero word supported there would have to equal that minimum word. For any codeword not in its span, at least one of v and v+c has at most floor(Δ/2) coordinates in the deleted support; therefore both residual images have at least ceil(Δ/2) ones. Recurse to obtain m≥Σ_{i=0}^{k−1}ceil(Δ/2^i). For k=4 and Δ=2e+1 the expression is precisely the displayed law.

Constructions attaining equality: e=0 uses the 4-coordinate identity code. e=1 uses the binary [7,4,3] Hamming code. e=2 uses the simplex [15,4,8] punctured on 4 positions, choose the four column vectors 1,2,3,4 (binary coordinates numbered 1..15); no functional is 1 on all four because 1+2=3, so puncturing removes at most three ones. e=3 punctures one simplex position and retains minimum weight 7. Concatenate q full simplex coordinate banks to the corresponding base bank (on the same four message bits), adding 15 coordinates and weight 8 per copy. These coordinates are physical distinct measurements; repeated functionals across concatenated banks are independently queried according to the stated error model. If the task instead forbids any repeated functional even on a separately supplied physical coordinate, only the base finite bank is covered, not the unbounded e law.

Exact binary check: use Hamming generator systematic rows (data 4 bits followed by 3 parity sums corresponding to columns 3,5,6,7) and verify weights on all fifteen nonzero messages. With simplex columns 1..15, exact minimum weights in the four base banks are 1,3,5,7. The finite spread may be implemented in F4^2 with lines {(x,ax):x∈F4} for a∈F4, plus {(0,x)}. These five planes cover all fifteen nonzero vectors, every pair disjoint, hence the b=3 and b=5 cases inherit exactly the same lower bound and decoding margin.

## Reproduction
```js
const bit=x=>{let b=0;while(x){b^=1;x&=x-1}return b};
const cols=[ [1,2,4,8], [1,2,4,8,11,13,14], Array.from({length:15},(_,i)=>i+1).filter(x=>![1,2,3,4].includes(x)), Array.from({length:14},(_,i)=>i+2) ];
for(let r=0;r<4;r++){
 const w=Array.from({length:15},(_,i)=>cols[r].reduce((s,c)=>s+bit(c&(i+1)),0));
 if(Math.min(...w)!==2*r+1)throw Error("minimum distance");
}
```

Archive lenses: [K4 bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session87_four_vertices_enumeration_20261028/K4_BRIDGE.md), [paired reversal rank gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526), [fixed sibling noise](https://github.com/eliottcassidy2000/math/blob/487f633e9edcfea84cea507de63f81e840c6ee1b/research/fixed-sibling-noise-affine-hamming-codes.md). The [peer's quotient distortion vs legality](https://github.com/eliottcassidy2000/each-problem/commit/ce444f1d747587dffe605a09b6cfe8167844714b) likewise prices the promised native source before interpreting a quotient. This is a robust linear query theorem, not a realization of every query by one physical normalized-port pair nor a general A000568 compression.
