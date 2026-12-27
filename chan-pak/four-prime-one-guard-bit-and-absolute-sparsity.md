# Four-prime Chan–Pak: one guard bit and sharp absolute sparsity

The [one-context four-prime construction](https://github.com/eliottcassidy2000/each-problem/commit/2df863bc16aa5a882e73a1a8533c0ba049eedd28) uses the pair (H,Q)=(101,1372),(113,1372) and four units 19,223,599,761. Its bound reserving a whole multiplicative period for the guard ratio is unnecessary. Use r=max(1,⌈d/3⌉) guards for modulus 2^a3^b5^c7^d, and replace at most **one** H101 guard by H113. All odd CRT residues still occur in the same single strong context.

## Why one swap suffices at every precision

At full precision a≥3 and b,c,d≥1, the four main units' binary rows span the hyperplane χ=0, where χ is mod4 sign plus mod3 sign plus mod7 quadratic sign (sum in F₂). All three signs live on direct C₂ factors of the Sylow 2-group. In particular a generator of the mod4 sign factor splits off χ, so the square subgroup of ker χ equals the square subgroup of the whole Sylow 2-group. Thus the four units generate the entire 2-primary kernel, not only its image in the ambient Frattini quotient. The odd-primary lifts are identical to the five-unit proof: 19 and 223 span both 3-directions and include the full 5- and 7-primary directions. The guard ratio flips χ. Hence the full unit group is the union of the main-unit group and its translate by this single ratio. Smaller exponents follow by projection. Equivalently, as the independent phase proof observes, 19² and 223² already supply the higher binary square kernel.

For the valuation dial let u=min(v₇(x),d). Since v₇(C)≥3r≥d, when u<d the divided target stays a 7-unit; when u=d no 7-coordinate remains. Thus d not d+1 is sufficient in the guard bound. Every other step of the previous proof is unchanged. The guard center surcharge is at most 1372·(1372^(1/3))^d, independent of a,b,c, rather than a whole group order in the exponent of 1372. The main-slot cost is not removed. Exact modular replay on the original five registers verifies all 57,272 targets; 24,120 need a swap with the deterministic choice of trying no swap first.

## Full modular coverage, but only Θ((log X)^9) literal values in this grammar

Now allow all slot counts freely, not only those used to prove residue coverage: m non-guard slots, s of them ternary, r≥1 guards of which at most one is H113. The main alphabet is H1,5,19,217,223,599,761. Every value is C+P with C=36·1372^r·336^s·16384^(m−s) and P the product of actual slot path counts. If C+P≤X then m+r≤log(X/36)/log 336. The seven main multiplicities, the H33 multiplicity, and r are nine nonnegative integer parameters; the optional swap is one bit. This gives O((log X)^9).

For the matching lower bound, use a large integer h, m in [h,11h/10], s in [0,h/20], and r in [1,h/20], replacing no guards. Take the six non-H1 main multiplicities independently in [0,h/10], and fill with H1. There are Θ(h³) centers: v₃(C)=s+2 determines s, v₇(C)=s+3r determines r, and v₂(C)=2+14m−10s+2r determines m. Moreover every center is divisible by 2^⌊13.5h⌋ and P<2^(11.5h). Distinct centers therefore cannot collide even after adding offsets. At each common center the six main multiplicities are recovered from the six distinct primes 5,19,7,223,599,761 in P (H217=7·31), once the fixed factors 33^s101^r are removed. Hence Θ(h⁹) distinct values occur below 2^(18h), giving the claimed lower bound. This proves sparseness *only of the explicit slot grammar*, not of all realizable Hamilton counts. Residue completeness alone supplies no absolute interval.

## Archive lenses and replay

- [Cubic parity solids and square-sum tetrahedron](https://github.com/eliottcassidy2000/math/commit/24d51dd70c570ba666a6431a4c7fccfb91e5147d) distinguish an index-two parity law from retaining the entire finer structure; here the square subgroup is checked separately.
- [Uniformizer conductor at arbitrary depth](https://github.com/eliottcassidy2000/math/commit/cffc6f66bae096d099324259cdce82530857c503) motivates retaining valuation depth rather than just the reduced class; full 7-adic cancellation costs exactly the requested modulus depth in this proof, not an additional digit.
- [Balanced ternary skew carrier](https://github.com/eliottcassidy2000/math/commit/ec60b9481ee9e0fff95b7e079815ba0c46c62d2a) separates the integer residual from its canonical quotient; the product offset here distinguishes parameters within a center but does not densify the center set.
- [Character-kernel atlas card](https://github.com/eliottcassidy2000/abstract-structures/commit/19b9b90c419b74a29315580e7d85e1e077d3a781) points to the exact quotient to keep. The group here is a combinatorial register for Hamilton counts.

```js
const seeds=[
[5,32,[8,1,3,6]],
[19,256,[30,60,24,48,32,5]],
[217,4096,[62,252,184,48,96,192,13,89]],
[223,4096,[158,252,184,48,224,65,141,40]],
[599,8192,[62,28,56,240,224,194,135,7]],
[761,16384,[68,105,154,1,75,349,268,123,159]],
[33,336,[46,28,56,48,33,2]],
[101,1372,[50,96,59,19,98,72,13]],
[113,1372,[6,28,48,69,9,91,23]]];
function prove(row){
 let n=row.length,N=1<<n, d=Array.from({length:N},()=>Array(n).fill(0)),F=Array(N).fill(0);F[0]=1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i===j?(row[i]>>j&1):((row[i]>>j&1)+(row[j]>>i&1)!==1))throw Error("not tournament");
 for(let S=1;S<N;S++) for(let i=0;i<n;i++)if(S>>i&1){const T=S^(1<<i);let v=T?0:1;for(let j=0;j<n;j++)if((T&row[i])>>j&1)v+=d[T][j];d[S][i]=v;F[S]+=v;}
 return [F[N-1],F.reduce((z,f,S)=>z+f*F[N-1-S],0)];
}
for(let n=0;n<64;n++){let row=[0,0,0,0],a=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(n>>a++&1)row[i]|=1<<j;else row[j]|=1<<i;
if(prove(row).join()==="5,32"){seeds[0][2]=row;break;}}
for(let [h,q,row] of seeds)if(prove(row).join()!==[h,q].join())throw Error([h,q,prove(row)]);
const G=[19,223,599,761];
function inv(a,m){let b=m,s=1,t=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!==1)throw Error("nonunit");return (s%m+m)%m;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function group(M){
const gs=G,g=[1],seen=new Set(g);
for(let i=0;i<g.length;i++)for(let y of gs){const h=g[i]*y%M;if(!seen.has(h)){seen.add(h);g.push(h);}}
const ord=gs.map(x=>{let q=x,k=1;while(q!==1){q=q*x%M;k++;}return k;});
return {seen,ord};
}
function pow(a,e,m){let x=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)x=x*a%m;return x;}
function v(n,p,cap){let s=0;while(s<cap&&n%p===0){n/=p;s++;}return s;}
let checked=0,swaps=0;
for(let [a,b,c,d] of [[3,1,1,1],[4,2,2,1],[3,2,2,2],[1,0,1,0],[1,1,0,2]]){
const M=2**a*3**b*5**c*7**d,{ord}=group(M);
const r=Math.max(1,Math.ceil(d/3)),m=b+c+d+ord.slice(0,4).reduce((x,y)=>x+y-1,0),cache=new Map(),Cs=new Map();
for(let x=1;x<M;x+=2){
 const s=v(x,3,b),u=v(x,7,d);
 if(!Cs.has(s))Cs.set(s,Number(36n*pow(1372n,BigInt(r),BigInt(M))*pow(336n,BigInt(s),BigInt(M))*pow(16384n,BigInt(m-s),BigInt(M))%BigInt(M)));
 const C=Cs.get(s),v0=3**s*7**u,Y=((x-C+M)%M)/v0,t=v(Y,5,c),unit=Y/5**t,N=M/(v0*5**t);
 if(!cache.has(N))cache.set(N,group(N).seen);
 const K=Number(pow(11n,BigInt(s),BigInt(N))*pow(31n,BigInt(u),BigInt(N))*pow(101n,BigInt(r),BigInt(N))%BigInt(N));
 let z=unit*inv(K,N)%N;if(!Number.isInteger(unit))throw Error("division");if(!cache.get(N).has(z)){swaps++;z=z*101*inv(113,N)%N;}if(!cache.get(N).has(z))throw Error([a,b,c,d,x]);
 checked++;
}
}
console.log({checked,swaps});
```
