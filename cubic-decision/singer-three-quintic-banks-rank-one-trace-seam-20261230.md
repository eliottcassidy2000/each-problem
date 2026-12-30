# Singer r=4: three five-node hyperplanes and exact rank-one five-clock seam

2026-12-30. Extends [the global cyclic cubic reduction](https://github.com/eliottcassidy2000/each-problem/commit/baeede793341a360d885e08ee1b8f65f4b7c5409) and [Euler's three quintic banks](https://github.com/eliottcassidy2000/each-problem/commit/885ab22ad8bf2938323801484c1bf2c0b7eadc1c). This is an actual linear incidence reduction, not a cubic-point descent.

In the Singer bank, identify dual binary spaces with F16 using Tr_{16/2}(hx). Over the global cyclic cubic field K the three five-node banks are the three multiplicative cosets of C5 in F16*. Use primitive t satisfying t^4+t+1=0. In the bank order t^r (t^3)^j, r=0,1,2 and j=0,...,4, the vectors are
    [1,8,12,10,15], [2,3,11,7,13], [4,6,5,14,9]
in the binary polynomial-bit convention. Trace evaluation of every nonzero dual binary vector has the pattern (4,2,2) in some order, with four containing nodes in exactly one bank. This follows already from the sum-zero five-point orbit and the fact that each spans F2^4: each trace count is even and positive, their sum is eight. There are precisely five contacts missing one specified node and containing the other four in each bank, one per node, by transitivity of the order-five subgroup.

## 1. Three distinct physical quintic hyperplanes

Write n_{ri} for the physical nodes and h_{ri} for the physical half-hyperplane containing the four other nodes of the same bank and not n_{ri}. Evaluated on its own bank, the five h_{ri} form an invertible diagonal matrix. Thus each five-node bank spans an actual projective P4 W_r; each five-contact normal bank also spans a dual P4 U_r. All are defined over K and permuted by the central C3 action.

The three W_r are distinct. If any two coincided, cyclic conjugation makes all coincide, so all fifteen nodes lie in one hyperplane. Any smooth contact contains eight nodes on its RNC4, which span that contact hyperplane; it would then be the common hyperplane and contain all fifteen, contradiction to the actual eight-node incidence. Dually the U_r are distinct: equality of two implies equality of all, contradicting the established rank-six full half-hyperplane normal span. In particular any two W_r together span the entire physical six-space, and any two U_r together span its full dual. The common intersection of the three W_r is a rational linear space of vector dimension three or four; the remaining issue is its restricted cubic, not the existence of a rational common linear carrier.

## 2. The 3x3 matrix of five-clock blocks has an exact Schur rank

Normalize physical row covectors so h_{ri}(n_{ri})=1. The fifteen-by-fifteen evaluation matrix H has rank SIX, with 5x5 diagonal blocks I; write its off-diagonal blocks A_rs. For any distinct r,s, the 10x10 submatrix with both blocks of rows and columns also has rank exactly six (both row and column spans are now the full ambient six-space). Eliminate the first diagonal I. It follows that
    rank(I-A_sr A_rs)=1.
This is rank EXACTLY one, not at most one. Moreover eliminating the first bank simultaneously gives
    rank [[I-A_10 A_01, A_12-A_10 A_02],
          [A_21-A_20 A_01, I-A_20 A_02]]=1.
In particular all four 5x5 Schur residual blocks are nonzero rank one with common outer-product factors across the two residual banks. It cannot be replaced with independent rank-one residuals for each pair.

## 3. Literal cyclic trace coordinates

In the cyclic C15 splitting case, over K the common quintic extension L/K has a generator sigma of order five. Choose the physical node and contact representatives equivariantly along each orbit, and perform the diagonal normalization equivariantly. Thus their 5x5 blocks are sigma-circulant with entries sigma^i(c_(j-i)). The associated K-linear operator on L is the skew polynomial
    A_rs(x)=sum_(d in S_rs) c_rs,d sigma^d(x).
This follows by embedding x into its five conjugate coordinates; the i-th output is sigma^i of the expression. In the order30 Galois case pass to the fixed field of normal C15 (quadratic over Q) and the cyclic quintic extension over its compositum with K; the same physical formulas hold there. No assertion of an automatic point descent is made from this auxiliary quadratic step.

With contact indexing chosen by the unique missing node, the off-diagonal supports, in cyclic order, are
    S_01=S_12={0,1,3},  S_10=S_21={1,2,3},
    S_02={0,1,2},       S_20={1,2,4}.
All nine literal coefficients in each product have multiplicity pattern (1,2,2,2,2) mod 5; the sole term is at offset zero. These supports can be replayed directly via trace Tr(tx). The physical characteristic-zero coefficients are not assumed to have any equal magnitudes.

Any rank-one K-linear map L->L is x->a Tr_{L/K}(b x) for nonzero a,b, by nondegeneracy of the trace. Therefore each of the five skew-polynomial coefficients of each rank-one Schur defect is nonzero and of form a sigma^d(b), with jointly synchronized factors across the four blocks. In particular the single zero-offset product term in A_sr A_rs cannot equal one. This exact rank-one trace seam is the next constraint on the three conjugate quintic banks. It is a field-level relation between literal physical evaluations, not a binary rank-only inference.

## 4. Field-coordinate replay

```js
function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&16)a^=19}return r}
const pow=(a,k)=>{let r=1;for(let i=0;i<k;i++)r=mul(r,a);return r};
const tr=a=>a^pow(a,2)^pow(a,4)^pow(a,8);
let banks=Array.from({length:3},(_,r)=>Array.from({length:5},(_,i)=>pow(2,r+3*i)));
let dual=banks.map(b=>banks.find(c=>c.every(y=>b.filter(x=>tr(mul(x,y))===1).length===4))).map(c=>c[0]);
let H=dual.map(y=>Array.from({length:5},(_,j)=>mul(y,pow(2,3*j))));
let order=H.map((h,i)=>banks[i].map(x=>h.find(y=>tr(mul(x,y))===0)));
let S=order.map(g=>banks.map(b=>b.map((x,k)=>tr(mul(g[0],x))===0?k:-1).filter(k=>k>=0)));
console.log({banks,order,S});
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let c=[0,0,0,0,0];for(let a of S[i][j])for(let b of S[j][i])c[(a+b)%5]++;if(c.join()!=="1,2,2,2,2")throw Error(c);}
```

Archive crosswalk (three actual historical lenses):
- [Four-coordinate reciprocal trace-Smith box](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-box-trace-smith-for-higher-tail.md): a literal trace pairing and a multiplication map share a named rank register, as does the rank-one trace residual here.
- [Elliptic two-octal trace lanes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-elliptic-two-octal-trace-lanes.md): marking separate cosets can recover trace information hidden by scalar sums; the two residual shores here must share actual outer-product factors.
- [Paley trace affine-plane rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/paley-trace-affine-plane-rank-p-cubed.md): preserve the subfield trace coordinates alongside the ambient rank, not simply the number of binary labels.

No line or Q-point is asserted. The constrained common plane and global cyclic seam are candidates for the remaining arithmetic converter.
