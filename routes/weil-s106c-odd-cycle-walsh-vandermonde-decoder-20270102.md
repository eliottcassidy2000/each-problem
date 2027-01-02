# S106c: the exact odd-cycle-to-Walsh Vandermonde decoder

Transfer1051 / 5415, index283. Actual [S106c](https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79) 706-line what_each_number_is.py and 606-line output read. Its heuristic identifies Walsh degree 2j with odd cycle length 2j+1, and defines cycle conflicts by shared arcs. The Hamilton odd-cycle polynomial uses VERTEX-disjoint cycles, not arc-disjoint ones. Also a Hamilton cycle uses all vertices, not all arcs. The correct relation between cycle lengths and Walsh levels is an exact finite-rank triangular read, derived below.

## Exact cycle-count Fourier components

Let C_l be the number of simple directed l-cycles, l odd>=3, in a uniform random labeled n-tournament (up to cyclic rotation). Its mean is (n)_l/(l 2^l). Use independent edge signs relative to a fixed orientation. For positive even s=2j, a support S with s edges contributes only if it is a disjoint forest of even-edge nontrivial paths. A proper subgraph of a simple cycle is necessarily such a path forest or a path forest with odd components; the latter cancel by reversing one odd component. A full cycle of odd l has odd Fourier degree and cancels by reversal.

Let c be the number of components of S, 1<=c<=min(j,n-s). Let chi(S) denote its fixed orientation sign: multiply the reference edge signs along one chosen traversal of each even path. Its normalized cycle-count Fourier coefficient is exactly

    chi(S) * 2^c * l * (l-s-1)_(c-1) / (n)_(s+c),    l>=s+1,

and is zero for l<=s. Here the falling factorial is zero when the nonnegative upper argument is smaller than its subscript. For l>=s+c choose the remaining l-s-c vertices in binom(n-s-c,l-s-c) ways. Contract each path, choose its orientation (2^c), arrange the l-s contracted blocks in a directed circular order ((l-s-1)!). Every resultant oriented cycle gives Fourier coefficient signed 2^-l. Divide by the mean; this simplifies to the displayed formula. For one contracted block the cyclic order is the unique order counted by 0!.

This explicitly shows why a single length cannot represent a whole Walsh level once two shapes occur. For instance at degree four, l=5 sees ONLY P5, and l=7 sees P5 and two disjoint wedges.

## Sharp cycle-read rank at a fixed Walsh degree

Let U_c be the sum of all signed Fourier characters of even path forests of 2j edges with c components, multiplied by 2^c/(n)_(2j+c). These functions have disjoint nonempty character supports. The level-2j part of C_l/E C_l equals

    l * sum_{c=1}^{min(j,n-2j)} (l-2j-1)_(c-1) U_c.

The corresponding level of H/E H is sum_c (n-2j)_c U_c, by the literal contracted Hamilton permutation formula.

For n>=2j+1, the number L of available odd cycle lengths >=2j+1 is floor((n-2j+1)/2). Their matrix in the U_c basis, after division of each row by l, has rank exactly min(L,j). Indeed each column is a monic polynomial of the successive degrees c-1 evaluated at distinct even integers l-2j-1, and the square submatrix of the first min(L,j) rows and columns is a Vandermonde matrix up to triangular change of basis. Thus when n>=4j-1, j distinct allowed odd lengths recover the ENTIRE j-component shape register and hence H at this level. Fewer reads cannot recover the whole shape register as a linear operator. This does not imply that j are necessary to recover a particular scalar H-level. When 2j+2<=n<4j-1, the rank is strictly smaller than the number of actual component shapes; at n=2j+1 only the single-path channel exists and is recovered. Missing rows cannot be supplied by claiming a longer cycle exists. At n=6 and j=2 the sole l=5 read is blind to two disjoint wedges.

This is a rational linear inversion of the Fourier-projected cycle statistics, NOT a claim that the raw (unprojected) cycle counts alone recover H(T) or a proof of Chan-Pak.

## Which lengths dominate by raw mean counts?

The source also says triangles dominate by sheer count. In the uniform random model,

    E C_(l+2) / E C_l = (n-l)(n-l-1)l/[4(l+2)].

For odd n>=5 the maximum over odd l is at n-2; for even n>=8 it is at n-1 (small n=3,4,6 the maximum is l=3). For n=5 the statement n-2=3 agrees. The ratio is >1 whenever n-l>=4, since l>=3; when n-l=2 it is <1, and when n-l=3 it is >1 for l>4. This is about average numbers of individual directed cycles, not the much more constrained cycle packings. The archive's small fixed-degree energy decay is valid but is not explained by the raw cycle abundance.

## Independent integer replay

Enumerated 8748 oriented cyclic permutations across n=3..8, l odd>=3. For each fixed feasible even-path forest shape, summed its literal coordinate sign product over cycles containing its edges. This is an unnormalized signed coefficient numerator before multiplying by 2^-l; all 39 comparisons matched.

```js
const fact=n=>{let p=1n;for(let i=1;i<=n;i++)p*=BigInt(i);return p};
const bin=(n,k)=>k<0||k>n?0n:fact(n)/fact(k)/fact(n-k);
let count=0,checks=0;
for(let n=3;n<=8;n++)for(let l=3;l<=n;l+=2){
 let cycles=[];const rec=(p,used)=>{
  if(p.length===l){cycles.push(p.slice());return}
  for(let v=p[0]+1;v<n;v++)if(!(used>>v&1)){p.push(v);rec(p,used|(1<<v));p.pop()}
 };
 for(let u=0;u<n;u++)rec([u],1<<u);count+=cycles.length;
 for(let s=2;s<=n-1;s+=2)for(let c=1;c<=s/2&&s+c<=n;c++){
  let S=[],b=0;for(let i=0;i<c;i++){let len=i===0?s-2*(c-1):2;for(let t=0;t<len;t++)S.push([b+t,b+t+1]);b+=len+1}
  let sum=0n;for(let P of cycles){let map=new Map();for(let i=0;i<l;i++){let u=P[i],v=P[(i+1)%l];map.set(`${Math.min(u,v)},${Math.max(u,v)}`,u<v?1:-1)}
   let term=1;for(let [u,v] of S){term*=map.get(`${u},${v}`)??0;if(!term)break}sum+=BigInt(term)}
  let want=l<s+c?0n:2n**BigInt(c)*fact(l-s-1)*bin(n-s-c,l-s-c);
  if(sum!==want)throw Error("cycle coeff");checks++
 }
}
if(count!==8748||checks!==39)throw Error("coverage");
```

Three archive lenses: [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [actual support versus arc mass](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [component-aware Walsh completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a). Compare the peer's [actual phase-budget graph character theorem](https://github.com/eliottcassidy2000/each-problem/commit/4b61120b7e6ffefd709fc5afee27b550f0d762e0): physical support restrictions change the frequency rank; neither graph's spectral identity is an unbounded extremal proof.
