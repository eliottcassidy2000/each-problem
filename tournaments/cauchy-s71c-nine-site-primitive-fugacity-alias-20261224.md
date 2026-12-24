# S71c: minimum-order physical fugacity alias and exact three-read extraction

Historical [S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) gives the degree-two Vandermonde extraction from I(2),I(3). The next degree has an actual sharp physical failure, not just a formal polynomial ambiguity.

Let I_T(x)=1+sum_j alpha_j x^j count packs of distinct pairwise vertex-disjoint directed odd cycles of length >=3 in the tournament, with directed cycles counted modulo rotation. The ordinary Hamilton path count equals I_T(2) by the odd-cycle formula. At n<=8 the packing degree is at most two, so the historical formulas recover every coefficient from I(2),I(3). At n=9, write B_x=(I(x)-1)/x. Three reads 2,3,4 give
alpha3=(B4-2B3+B2)/2,
alpha2=B3-B2-5alpha3,
alpha1=B2-2alpha2-4alpha3.
For a fixed pair I(2),I(3), the full cubic integer coefficient fiber lies along a single primitive integer vector (6,-5,1), since a difference polynomial is divisible by x(x-2)(x-3) and its leading term is integral. Nonnegativity restricts this line, but actual realizability still matters.

## Two strong nine-vertex boards attain the primitive difference

Encode the upper-triangle pair order lexicographically as bits, bit 1 gives lower-to-higher orientation. Equivalently the out-neighborhood row bit masks in vertex order 0..8 give:

- A mask 25901118557, rows (186,208,315,482,40,2,437,52,179), coefficients (242,95,2).
- B mask 14477062704, rows (96,457,99,373,231,322,128,45,213), coefficients (248,90,3).

Both boards strongly connected, with H=I(2)=881, I(3)=1636. Their I(4) values are 2617 and 2625. The difference is exactly x(x-2)(x-3), the primitive nonzero integer difference, so neither a weaker lattice lower bound nor a larger sample is necessary. This establishes n=9 as first possible and actual failure for these two prescribed evaluation points. It proves that a third reading at any nonzero point other than 2,3 is necessary in the worst case if the goal is coefficient recovery from this fixed pair, and sufficient at this order. It does not assert that a single enormous integer encoding cannot record all coefficients.

For any n>=9 one can pad both tournaments by the same transitive ordinal summand, which introduces no odd cycles involving both factors. Their packing polynomial difference is unchanged, hence the two-read failure persists at every larger order (this padding does not preserve strong connectivity). More general common ordinal padding multiplies the difference polynomial by the pack polynomial of the added tournament, preserving the two evaluation matches. The actual strong pair at nine is independently sufficient for the sharp first failure.

Exact algorithm: for each subset count its directed odd Hamilton cycles using a fixed minimum start and Held-Karp DP, avoiding cyclic rotation duplicates. Then a second subset DP either omits its least vertex or selects a named cycle containing it, convolving the degree-1 term with the remaining subset pack counts. Independently compute full Hamilton paths and reachability. Fixed pseudorandom scan found the primitive witness at index 795. The proof uses the displayed bit masks and direct verification, not the completeness of the search.
```js
function coeff(A){let n=A.length,N=1<<n,pc=new Uint8Array(N);for(let x=1;x<N;x++)pc[x]=pc[x>>1]+(x&1);let C=new Int32Array(N);for(let r=0;r<n;r++){let cap=1<<(n-r-1),D=new Int32Array(cap*n);for(let u=r+1;u<n;u++)if(A[r]>>u&1)D[(1<<(u-r-1))*n+u]=1;for(let mask=1;mask<cap;mask++){let total=0;for(let u=r+1;u<n;u++){let z=D[mask*n+u];if(!z)continue;if(A[u]>>r&1)total+=z;for(let v=r+1;v<n;v++)if(!(mask>>(v-r-1)&1)&&(A[u]>>v&1))D[(mask|(1<<(v-r-1)))*n+v]+=z;}if(pc[mask]%2===0)C[(mask<<(r+1))|(1<<r)]=total;}}
let F=Array.from({length:N},()=>[1,0,0,0]);for(let mask=1;mask<N;mask++){let bit=mask&-mask,m=mask^bit;F[mask]=F[m].slice();for(let t=m;t;t=(t-1)&m){let s=t|bit;if(!C[s])continue;let a=F[mask^s];for(let j=1;j<=3;j++)F[mask][j]+=C[s]*a[j-1]}}return F[N-1].slice(1)}
function row(mask,n){let A=Array(n).fill(0),i=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){if(mask>>BigInt(i++)&1n)A[x]|=1<<y;else A[y]|=1<<x}return A}
function value(c,x){return 1+c[0]*x+c[1]*x*x+c[2]*x*x*x}
let seed=12345678;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function H(A){let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&(A[i]>>j&1))D[(m|1<<j)*n+j]+=D[m*n+i];let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h}
function strong(A){let n=A.length;return A.every((_,s)=>{let a=1<<s,b;do{b=a;for(let i=0;i<n;i++)if(a>>i&1)a|=A[i]}while(a!==b);return a===(1<<n)-1})}
console.log([25901118557n,14477062704n].map(m=>{let A=row(m,9),c=coeff(A);return {mask:String(m),c,A,strong:strong(A),H:H(A),I2:value(c,2),I3:value(c,3),I4:value(c,4)}}))
```

## Crosswalk
- [S71c two-and-three extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) supplies the precise degree-two threshold.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the primitive feasible difference, not merely the kernel dimension, is the sharp issue.
- [Odd-interval Hankel bank](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md): separating the true state count from a fixed read budget.

The peer's [actual primitive covering fugacity collisions](https://github.com/eliottcassidy2000/each-problem/commit/efd06a7a7fa20fda96e6b25b3ec463e0739a7a94) are a distinct runner realization of a polynomial with prescribed roots. Here the hidden coefficient is the number of full triple-triangle packs; in the peer's case it is a missing-window mass. No Lonely Runner, Chan-Pak, or Betti identification follows.
