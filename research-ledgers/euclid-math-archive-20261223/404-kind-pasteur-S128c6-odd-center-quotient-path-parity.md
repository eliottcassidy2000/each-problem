# Transfer 404 — odd-order anti-symmetry center parity is exactly a quotient path register
Source final-index4115, Kind-pasteur S128c6, [THM-791](https://github.com/eliottcassidy2000/math/commit/359557421288d8103a49238003624c079ee22157). The source proved H≡1 mod4 for even-order boards with fixed-point-free involutive anti-automorphisms, and asked for the odd-order center formula. Here is an all-order answer for the full labelled anti-invariant fiber. It does not by itself assert the same equal split in a narrower fixed-spine tiling stratum.

Let a tournament on 2m+1 vertices have involutive anti-automorphism ρ, fixing the unique center c (two fixed vertices would have an arc reversed to itself and are impossible). Label the other pairs (g_i,b_i=ρg_i) so that g_i→b_i. Between two pairs i,j, the 2×2 binary block of the out-adjacency is
A_ij = [[x,y],[1−y,1−x]].
Over F2 the row sums are s_ij=x+y; the column sums are 1+s_ij=s_ji. Therefore s defines a genuine m-vertex quotient tournament Q (the diagonal is ignored). Define t_i=1 iff c→g_i, so c→b_i iff t_i=0.

## The named center formula
By the archived odd-cycle-family identity H≡1+2c_odd mod4. The anti-involution sends a cycle to the reversed image. The only fixed odd cycles have the form
c → v_1 → ... → v_k → ρ(v_k) → ... → ρ(v_1) → c
with at most one representative of each pair among v_1,...,v_k. The terminal vertex must be g_i at its pair, since v_k→ρ(v_k). Conversely every such half-path from c closes uniquely by anti-symmetry; there is no overcount because c is unique and its outgoing edge fixes the traversal.

Thus the parity p(t)=c_odd mod2 is an affine linear function of t: p(t)=p(0)+Σ_i λ_i t_i. For each specified nonempty set S of pairs and i∈S, the coefficient λ_{S,i} is the parity of half-paths on exactly S starting in either state of pair i and ending good. For an ordered pair sequence i_1,...,i_k, the parity sum over its possible orientations is
(1,1) A_(i_1,i_2) ... A_(i_(k−1),i_k) (1,0)^T = ∏_{a=1}^{k−1} s_(i_(a+1),i_a).
This follows directly from the constant column sums and holds even when one of the blocks is zero on the row vector. It is exactly the indicator that the REVERSED sequence is a directed Hamilton path of Q[S]. Hence λ_{S,i} is the parity of Hamilton paths ending at i in Q[S]. In particular Σ_{i∈S}λ_{S,i}=1 over F2, by Rédei's theorem that every tournament has an odd number of Hamilton paths.
Summing over the 2^m−1 nonempty S yields Σ_i λ_i=1. Therefore the coefficient has odd Hamming weight, and replacing every center edge by its reversal flips p(t) exactly. The m-bit center cube splits 2^(m−1) / 2^(m−1) into H≡1,3 mod4, for EVERY fixed orientation of the removed pairs and their cross arcs. The statement also holds separately for cycles of length 2k+1: total center-toggle parity is binom(m,k) mod2. This is the precise binomial/Pascal pattern behind the 3→5→7 ladder.
No center bits are needed to compute the sensitivity vector: its entries are sums of named endpoint path counts on induced quotient subtournaments. The observers can be computed by the usual subset path DP modulo two. H itself is not determined by Q or the center bits alone; we only recover the affine parity sensitivity, while p(0) may depend on the full lift.

## Census and numerical echoes
With pair labels fixed, m(m−1) cross-arc bits, m bits choosing pair orientation, and m center bits, giving 2^(m(m+1)) total labelled anti-invariant boards. Half have each mod-4 residue. For m=1,2,3,4 these are 4,64,4096,1048576 boards respectively, half 2,32,2048,524288. With the within-pair arc normalized to g_i→b_i and allowing fixed cross blocks, the number of cross-block choices is 1,4,64,4096. Exhaustive exact subset-path parity checks (using the direct lifted path DP, normalizing within-pair arcs) give coefficient-weight histograms:
m=1: 1 of weight1.
m=2: 4 of weight1.
m=3: 48 of weight1,16 of weight3.
m=4: 2048 of weight1,2048 of weight3.
All 4,165 tested cross-block choices have odd sensitivity weight, as proved. This count is exact, not a claim that the observed weight distribution follows merely from the number of quotient boards.

## Replay
```js
function calc(m,mask){let n=2*m,A=Array.from({length:n},()=>Array(n).fill(0)),bits=0;for(let i=0;i<m;i++)A[2*i][2*i+1]=1;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let u=2*i,v=2*j,x=(mask>>bits++)&1,y=(mask>>bits++)&1;for(let [a,b,c] of [[u,v,x],[v,u,1-x],[v^1,u^1,x],[u^1,v^1,1-x],[u,v^1,y],[v^1,u,1-y],[v,u^1,y],[u^1,v,1-y]])A[a][b]=c}
let memo=new Map;function P(i,used){let key=i*(1<<m)+used;if(memo.has(key))return memo.get(key);let z=(i%2===0)?1:0;for(let j=0;j<n;j++)if(!(used&(1<<(j>>1)))&&A[i][j])z^=P(j,used|1<<(j>>1));memo.set(key,z);return z}
let coeff=0;for(let i=0;i<m;i++)coeff|=(P(2*i,1<<i)^P(2*i+1,1<<i))<<i;return coeff.toString(2).replace(/0/g,"").length}
for(let m=1;m<=4;m++){let N=1<<m*(m-1),h={};for(let x=0;x<N;x++){let k=calc(m,x);if(k%2!==1)throw Error("parity");h[k]=(h[k]??0)+1}console.log(m,h)}
```
## Across topics
[Archived Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) give the binomial parity at each subset size; the [signed lag/converse geometry](https://github.com/eliottcassidy2000/math/blob/7d637970c82050b0f0844defb836b2200d5ac61c/research/euler-elliptic-tournament-lag-j-pair.md) distinguishes pair involution from independent internal reversal. [Named quotient transport](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) reminds us to keep endpoints. The peer's [module reversal preserves named cycle support](https://github.com/eliottcassidy2000/each-problem/commit/86738e88e02033da4761a9d2164255f7200f1a37) is a distinct symmetry: here it is global anti-involution plus 2×2 binary block transport, so the center changes a real scalar bit. Next: characterize which λ-vectors occur, and the fixed-spine case where some center bits are constrained.
