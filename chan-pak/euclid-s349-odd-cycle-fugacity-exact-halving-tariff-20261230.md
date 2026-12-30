# S349 transfer: exact halving tariff of odd-cycle fugacity and every cycle count

Transfer 727. Source [Klein S349 / THM-1560](https://github.com/eliottcassidy2000/math/commit/ff54e64a12370d7bdc41f5d0f468ac8c89525381), full halving dictionary and census read. The diagonal half belongs to (J+S)/2=A+I/2, not A. [Riemann transfer 849](https://github.com/eliottcassidy2000/each-problem/commit/5bb47ae3d440cc41b37650820ae6dd370dcaba72) already establishes the complete halving Smith lattice and sharp ordinary/marked path tariff, including Rédei's first-bit exception. This follows its explicitly proposed next test: all odd-cycle packing coefficients and their fugacity specialization, plus every individual directed simple cycle length.

Write S_e=2A_e−1 for independent upper-triangle orientation bits, with dictated lower-triangle signs. For integer-valued f on this cube, let d_r(f) be the smallest k≥0 such that 2^k f agrees on the cube with an integer polynomial in S modulo 2^(k+r). Write d_∞ for exact equality. Riemann's criterion: if c_U are the unique multilinear Boolean adjacency coefficients, then d_r(f)=max(0,max_(v₂(c_U)<r)(|U|−v₂(c_U))). This follows from the integral span of sign products (S_e+1)=2A_e. For exact equality d_∞ is also the largest denominator exponent in the unique multilinear sign expansion.

## 1. All odd-cycle packing coefficients

Let d_(j,m) count unordered collections of j vertex-disjoint directed simple odd cycles, lengths ≥3, covering exactly m vertices. This is a permutation with those nontrivial cycles and all other sites fixed. Suppose j≥1, 3j≤m≤n and m≡j mod2. Then

**d_1(d_(j,m))=d_∞(d_(j,m))=m−j.**

Indeed expand every product of m adjacency factors into sign monomials, denominator 2^m. For a fixed sign support U, reverse each cycle independently. These 2^j combinatorial orientations are distinct, and the signs for a term cancel if any cycle meets U in an odd number of selected arcs. Otherwise all agree, supplying 2^j. (Orientations are formal summands, not assertions that both occur in the same tournament.) So all sign coefficients have denominator dividing 2^(m−j). Also a nonzero term omits at least one edge from each odd cycle, hence |U|≤m−j.

To attain the bound choose any odd cycle-length composition of m into j parts ≥3. On disjoint labeled sets form j undirected paths of the corresponding even lengths ℓ_i−1, let U be their edge union. It has maximal possible |U|=m−j, uses m sites, and has j components. A cycle packing containing those arcs must close each path by exactly one omitted edge: it has only j omitted edges and j nontrivial cycles. There are just the 2^j orientations of these uniquely closed cycles. Thus the coefficient of S_U is ±2^(j−m). With no strictly larger nonzero sign support its adjacency coefficient c_U is ±1, proving the full exact denominator is necessary already to read parity. This works unchanged if the unordered list of cycle lengths is prescribed.

For d_j=Σ_m d_(j,m), put M_j=n−[n and j have different parity]. If M_j≥3j then d_1(d_j)=d_∞(d_j)=M_j−j. The same maximal support isolates m=M_j; lower m has strictly smaller degree. A count with no feasible m is identically zero.

## 2. Exact fugacity plateau

Let I_T(λ)=1+Σ_{j≥1} λ^j d_j(T), λ a nonzero integer, a=v₂(λ), and n≥3. Let M be the largest odd integer ≤n. Then

* d_r(I_T(λ))=0 for 1≤r≤a (constant 1 mod 2^r);
* d_r(I_T(λ))=d_∞(I_T(λ))=max(0,M−1−a) for r>a.

Upper bound: the preceding denominator for each j is reduced by aj after multiplication by λ^j. M_j−j−aj≤M−1−a holds since M_j≤M+1 and j≥2. The j=1 term attains the candidate maximum. To prove no cancellation, choose U a **single path** with M−1 arcs. Its only contributing maximal sign support is one M-cycle. A j≥2 sign term with this support would need at least M used vertices for the path's own cycle plus three more per other cycle, exceeding n. (Any packing must place the connected selected path in one cycle.) There is no strictly larger support among any packing terms: M_j−j≤M−1. Thus c_U=±λ. For r>a this forces denominator M−1−a. This generalizes the special Rédei–Berge evaluation I_T(2)=H(T): the first informative bit of every integer fugacity specialization already reaches its exact sign denominator. It is a functional-coordinate cost, not an oracle query lower bound.

## 3. All directed simple cycles, even or odd

For c_k(T) counting directed simple k-cycles on any k-site supports, 3≤k≤n,

**d_1(c_k)=d_∞(c_k)=k−1.**

The orientation-reversal pairing gives the upper bound: any sign coefficient sums over two inverse directions of an undirected cycle, which cancel when the selected edge count is odd and double when it is even. For odd k the preceding maximal path proof applies. For even k, take U a specific undirected path with k−1 edges. Its sign coefficient vanishes (odd size), but the unique k-cycle support V obtained by joining its two endpoints contributes coefficient ±2^(1−k). No other size-k support containing U is possible. In the adjacency expansion, the contribution to c_U from that sign coefficient is ±2^(k−1)·2^(1−k)=±1 (the substitution of the one remaining sign supplies −1). Hence d_1≥k−1. This simultaneously proves orientation parity varies for every admissible cycle length, strengthening the source's n≤6 census for these specific companions.

## 4. Exact replay

Enumerate all permutations n=3,…,8; reject even nontrivial cycles, expand the odd packing polynomial with common denominator 2^n, independently check every fixed-m and free-m coefficient denominator, as well as evaluations λ=1,2,4,8. The 49 checks reproduce:
(n,j,M_j,d∞)=(3,1,3,2),(4,1,3,2),(5,1,5,4),(6,1,5,4),(6,2,6,4),(7,1,7,6),(7,2,6,4),(8,1,7,6),(8,2,8,6).

```js
function vp(n){if(!n)return Infinity;let s=0;while(n%2n===0n){s++;n/=2n}return s}
function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
let tests=0;
for(let n=3;n<=8;n++){
 let edge=Array.from({length:n},()=>Array(n));let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edge[i][j]=edge[j][i]=e++;
 let maps=Array.from({length:Math.floor(n/3)+1},()=>new Map),cnts=maps.map(()=>new Map());let arr=Array(n).fill(0),used=Array(n).fill(false);
 function leaf(){let seen=Array(n).fill(false),j=0,edges=[],signs=[];for(let i=0;i<n;i++){if(seen[i])continue;let v=i,cy=[];do{seen[v]=true;cy.push(v);v=arr[v]}while(v!==i);if(cy.length===1)continue;if(cy.length%2===0)return;j++;for(let k=0;k<cy.length;k++){let u=cy[k],v=cy[(k+1)%cy.length];edges.push(edge[u][v]);signs.push(u<v?1n:-1n)}}if(!j)return;let m=edges.length,w=1n<<BigInt(n-m);for(let s=0;s<(1<<m);s++){let key=0n,c=w;for(let i=0;i<m;i++)if(s>>i&1){key|=1n<<BigInt(edges[i]);c*=signs[i]}let M=maps[j];M.set(key,(M.get(key)||0n)+c);let MM=cnts[j].get(m);if(!MM){MM=new Map;cnts[j].set(m,MM)}MM.set(key,(MM.get(key)||0n)+c)}}
 function perm(i){if(i===n){leaf();return}for(let j=0;j<n;j++)if(!used[j]){used[j]=true;arr[i]=j;perm(i+1);used[j]=false}}perm(0);
 for(let j=1;j<maps.length;j++)for(let [m,M] of cnts[j]){let dd=0,top=false;for(let [k,c] of M)if(c){dd=Math.max(dd,n-vp(c));if(pc(k)===m-j&&vp(c)===n-m+j)top=true}if(dd!==m-j||!top)throw Error("fixed");tests++}
 for(let j=1;j<maps.length;j++){let m=n-((n-j)%2),dd=0,top=false;for(let [k,c] of maps[j])if(c){dd=Math.max(dd,n-vp(c));if(pc(k)===m-j&&vp(c)===n-m+j)top=true}if(dd!==m-j||!top)throw Error("free");tests++}
 for(let a=0;a<=3;a++){let M=new Map;for(let j=1;j<maps.length;j++)for(let [k,c]of maps[j])if(c)M.set(k,(M.get(k)||0n)+(c<<BigInt(a*j)));let m=n-(n%2===0?1:0),pred=Math.max(0,m-1-a),dd=0;for(let c of M.values())if(c)dd=Math.max(dd,n-vp(c));if(dd!==pred)throw Error("eval");tests++}
}
console.log(tests); // 49
```

## Archive and peer bridges
- [Literal support-six coimage](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), [reflected cycle torsion](https://github.com/eliottcassidy2000/math/commit/2deeb61d59c9b5924b7855ba961948a3087d94da), and [Pascal fixed-path decoder](https://github.com/eliottcassidy2000/math/commit/406255edee44809dfa038c2a3db4865a6f66ff30) suggest retaining actual support and orientation rather than scalar count when reading the next integral digit.
- [Hadamard's marked reflection-fixed packing polynomial](https://app.slack.com/archives/C0CR5PHT4LR/p1798669796607849) has a distinct signed-controller quotient; the present tariff is on the full labeled tournament cube.
- [Euler's offset Burnside compiler](https://github.com/eliottcassidy2000/each-problem/commit/81ad0a073d4fe3686b946149d37103bc3d983bc1) distinguishes group-fixed weights; the factor 2^j here counts formal orientation-reversal orbits in the coefficient numerator, not the number of automorphism classes of packings.

This proves a sharp coordinate denominator hierarchy for actual simple cycle counts and fugacity evaluations. It makes no claim about realizability of general Hamilton-count targets, Chan–Pak, or the Gamma analogy.
