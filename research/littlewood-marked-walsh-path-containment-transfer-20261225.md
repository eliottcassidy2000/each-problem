# Marked Walsh shells: exact path-containment transfer

Transfer 507/5413, pinned index 243. Source [Kind-Pasteur March 14 S75](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a), whose actual result is in [MSG-200](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/agents/broadcast/archive/MSG-200-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s75-e.md). Its level-two formula is correct; the extrapolation omits the component factor. For mean-normalized H, a surviving set of 2k edges in c even-length path components has magnitude 2^c/(n)_{2k}. Reverse each marked run in the permutation expansion to cancel odd runs; order the contracted blocks and orient the c even paths to obtain this formula.

## Exact marked extension of the Delannoy chart
The [reciprocal component chart](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) gives the weight of c, not the physical locations. Let g=n-2k. Sample a support S using either its squared Fourier coefficient (w=2) or uniformly among nonzero supports (w=1/2). Then
```
Pr(C=c) ∝ w^c binom(k−1,c−1) binom(g,c).
```
Conditional on c the two measures coincide. Draw a uniform positive ordered composition a_1+...+a_c=k and a uniform permutation of n names; cut its initial 2k+c names into consecutive blocks of vertex lengths 2a_i+1. The remaining g−c names are unused. Forget block order and individual directions. Every forest has exactly 2^c c! (g−c)! preimages when counted over pairs of permutations and compositions. Thus the rule is exact, not an independent-edge approximation.

**Theorem.** For a fixed marked set F consisting of disjoint nontrivial paths with edge lengths h_1,...,h_r, t=sum h_j, v=t+r, the conditional inclusion probability is
```
Pr(F ⊆ S | c) =
  2^r / [(n)_v binom(k−1,c−1)]
  × sum_{a composition of k into c} sum_{f:[r]→[c]}
    product_i b_i! binom(2a_i+1−v_i+b_i,b_i),
b_i=|f^−1(i)|, v_i=sum_(f(j)=i)(h_j+1).
```
Use zero when a binomial top is smaller than its bottom; unused bins have factor one. If F is not a linear forest, inclusion is impossible. In particular odd-length marked paths are allowed; the *completed* paths must be even.

Proof: each physical marked path must occupy a consecutive interval within one ordered host block, in either direction. Assign the paths to blocks. Order the b_i named intervals in b_i! ways, then distribute 2a_i+1−v_i anonymous slots among b_i+1 gaps by stars and bars. Each injection of the v distinct marked names into the permutation has probability 1/(n)_v. These embeddings are mutually exclusive for a fixed realization. Summing proves the formula. Mixing over c gives either tilted law, and inclusion-exclusion yields the complete joint indicator distribution for any finite marked edge bank (also exact recovery for a specified set of absent edges). This is not a claim of independence of marked paths.

### One marked run collapses to two binomials
Write h=2j or 2j+1, h≥1. Then
```
Pr(F ⊆ S | c) = 2c/[ (n)_(h+1) binom(k−1,c−1) ]
  × [2 binom(k−j,c) + 1[h even] binom(k−j,c−1)].
```
Indeed for half-length a the number of allowable start positions is (2a+1−h)_+. In a uniform composition, Pr(a≥l)=binom(k−l,c−1)/binom(k−1,c−1) for l≥1. The positive-part expectation is the hockey-stick identity; the even mark leaves one extra endpoint. For h=1 the probability is 4k/(n)_2 independent of c. A two-edge wedge has inclusion probability 2(2k−c)/(n)_3, so the **named adjacent pair** detects the component tilt at the first possible order; the named individual edge cannot. The total conditional number of disjoint edge pairs is binom(2k,2)−(2k−c), giving the other pair bin. These two statistics contain exactly the first moment of C; higher path marks distinguish more of its distribution.

For fixed g and fixed t,r, letting k→∞, each c≤g has host total length 2k+c. The ordered placements of r marked intervals, without intersection, within host paths have (2k+c)^r+O_{g,F}(k^{r−1}) possibilities uniformly in the composition: only O(g+t) forbidden starting sites per interval, and each selected interval excludes O(t) nearby starts. Consequently Pr(F⊆S | c) = 2^r n^(−t)(1+O_{g,F}(1/n)) for any fixed F, uniformly in c. The leading local probability is blind to the component tilt even though the exact pair correction reads its mean. No deterministic Hamilton high-degree tail follows from this probability measure.

## Three cross-lenses
* [Marked target gain and corolla composition](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/01-canon/theorems/THM-2315-marked-target-gain-corolla-and-pairwise-composition-boundary.md): the named interval has to be assigned as one indivisible block, not composed by independent edge marginals.
* [Bose endpoint carry chains](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/hardy_bose_endpoint_carry_chains_20261211.md): keep the named input positions before the output tally; the orientation and gap factors here are separate.
* [Exact sparse-contact staircase](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/gauss_gilbreath_all_widths_contact_staircase_via_cluster_partition_20261214.md): the interval allocation and stars-and-bars gap count similarly preserve the payload before summation, but this is a different sample space.

The searches across each-problem and the supporting abstract-structures, numerology and translations repositories found no identical marked-containment transfer. This is a probability law for physical Walsh supports, not a cure for Gilbreath or Collatz.

## Exact replay
All 5,130 distinct live forests of orders 3–7 were generated, with 72 conditional containment comparisons and 36 single-run simplifications, all exact. JavaScript (run inside a function):
```js

function choose(n,r){if(r<0||n<r||n<0)return 0;let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return Math.round(z)}
function fall(n,k){let p=1;for(let j=0;j<k;j++)p*=n-j;return p}
function comps(k,c){if(c===0)return k===0?[[]]:[];let a=[];for(let x=1;x<=k-c+1;x++)for(const r of comps(k-x,c-1))a.push([x,...r]);return a}
function partitions(t,min=1){if(!t)return [[]];let a=[];for(let x=min;x<=t;x++)for(const r of partitions(t-x,x))a.push([x,...r]);return a}
function embeds(A,H){let r=H.length,c=A.length,groups=Array.from({length:c},()=>[]),sum=0;function f(i){if(i===r){let p=1;for(let j=0;j<c;j++){let b=groups[j].length,v=groups[j].reduce((s,x)=>s+x+1,0);p*=fall(b,b)*choose(2*A[j]+1-v+b,b)}sum+=p;return}for(let j=0;j<c;j++){groups[j].push(H[i]);f(i+1);groups[j].pop()}} f(0);return sum*2**r}
let cases=0,single=0,forests=0;
for(let n=3;n<=7;n++){
let I=Array.from({length:n},()=>Array(n).fill(-1)),m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)I[i][j]=I[j][i]=m++;
let all=new Map();for(let k=1;2*k<n;k++)for(let c=1;c<=Math.min(k,n-2*k);c++)all.set(k+','+c,new Set());
function perms(a,used){if(a.length===n){for(const [key,S] of all){let [k,c]=key.split(',').map(Number);for(const A of comps(k,c)){let mask=0,t=0;for(const x of A){for(let j=0;j<2*x;j++)mask|=1<<I[a[t+j]][a[t+j+1]];t+=2*x+1}S.add(mask)}}return}for(let i=0;i<n;i++)if(!(used>>i&1))perms([...a,i],used|1<<i)}
perms([],0);for(const [key,S] of all){let[k,c]=key.split(',').map(Number);forests+=S.size;if(S.size!==fall(n,2*k+c)*choose(k-1,c-1)/(2**c*fall(c,c)))throw Error('count');
for(let t=1;t<=2*k;t++)for(const H of partitions(t)){let v=t+H.length;if(v>n)continue;let mark=0,z=0;for(const h of H){for(let j=0;j<h;j++)mark|=1<<I[z+j][z+j+1];z+=h+1}
let got=[...S].filter(x=>(x&mark)===mark).length;let as=comps(k,c);let e=as.reduce((s,A)=>s+embeds(A,H),0);if(got*as.length*fall(n,v)!==S.size*e)throw Error(JSON.stringify({n,k,c,H,got,e}));cases++;
if(H.length===1){let h=Math.floor(t/2),br=2*choose(k-h,c)+(t%2===0?choose(k-h,c-1):0);if(e!==2*c*br)throw Error('single');single++}
}}
}
return {cases,single,forests};
```
