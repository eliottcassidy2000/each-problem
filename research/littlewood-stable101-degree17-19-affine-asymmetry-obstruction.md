# Pointwise 101-stable phases at degrees 17–19 must be genuinely affine-asymmetric

Archive source: [stable phase degree-sixteen prime-square bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md), and [the separate coherent 101 moment exclusion through 49](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/pi-polynomial-phase-101-moment-multiplicity-through-degree49.md). The pointwise problem beyond degree16 is not solved by the older coherent exclusion. We narrow the first unknown degrees to an explicit small set of image histograms and prove that every potential phase in this range has no nontrivial affine input/output equivariance. This does not exclude a genuinely asymmetric phase.

## Exact multiplicity restrictions

Let p=101, A={0,1,9,10,11,90,91,92,100} (the stable signed-digit palette). For F:F_p->A, nonconstant polynomial degree d<=19, each value multiplicity n_a<=d, sum n_a=101. For i=0..5, degree F^i<=95<100, hence sum_a n_a a^i=0 mod101. The source's Vandermonde argument now says
n_a = w_a(u+v a+z a²) mod101,
w=(25,96,24,96,24,24,96,24,96) in displayed A order. Enumerate all 101³ triples and keep least nonnegative representatives with sum101. Exactly 47 satisfy this sum; among these, only four have maximum <=19:
- (13,8,12,7,17,17,7,12,8), and its rotation by multiplication by ten (13,7,17,8,12,12,8,17,7), maximum17;
- (3,0,12,19,18,18,19,12,0), and its times-ten rotation (3,19,18,0,12,12,0,18,19), maximum19.

At d17 or18 only the first two survive, so the image must contain every one of the nine symbols. At d19 two further seven-symbol histograms are possible. No arbitrary count vector other than these four remains, but each is only a necessary condition.

All four are symmetric under value negation. Their distinct nonzero pair multiplicities and unique count at zero imply that the only affine permutations of F_p preserving any one of the four full histograms (including missing symbols) are identity and negation. A direct finite replay below checks this too.

## Every reflected odd or even phase fails through degree19

A polynomial even about any center has all its value multiplicities even except possibly the value at that center, since the domain reflection is fixed-point-free away from it. Each candidate histogram above has three or five odd count entries, so even symmetry is impossible.

For odd symmetry about a center with zero output center, translate the input center to 0. Then F(x)=x P(x²) with deg P<=(d-1)/2. It suffices to test all such P at degree19 (this includes every lower odd degree). Values on x=1,...,10 determine P by interpolation at x², and the remaining positive half x=11,...,50 must also be in A; the negative half is automatic. This is a ten-coordinate named word problem over nine symbols, and a 5+5 meet-in-middle with exact bitset intersection closes **all 9^10=3,486,784,401 words**, not a random sample. Result: zero polynomial only. As independent smaller check, degree17 (4+5 split) also gives zero only. The full degree19 scan used 126,203,504 bitwise intersection steps, degree17 13,881,383. The replay below provides the exact interpolation masks, so it can be verified without huge polynomial-by-polynomial evaluation.

## Consequence: no nontrivial affine input/output equivariance

Suppose a prospective phase satisfies F(g(x))=h(F(x)) with affine permutations g,h over F_101 and g nonidentity. The output map h preserves the multiplicity histogram, since g permutes input. Therefore h is ±identity by the four-profile calculation. If g is a nontrivial translation, its order is 101; iterating the relation implies h=identity on the nonzero image, and transitivity forces F constant, contradiction. Otherwise g is an affine dilation about some center with order k>=2 dividing 100. If h is negation, g must have even order (otherwise iteration gives F=-F). The power g^(k/2) is reflection about the center, forcing F either even or odd about that center, both excluded. If h is identity, all fibers except possibly the center fiber have sizes divisible by k. The symmetric paired counts force k to divide each paired count, since at least one member of each pair is not the center value. In each profile the gcd of the positive paired counts is 1. Contradiction.

Thus no nontrivial affine input symmetry can induce an affine output symmetry through d19. This also rules out simple multiplicative subgroup constructions at those degrees, even after arbitrary affine shifts. At d25 the simple eight examples F(x)=c x^25 for c in A\\{0} do exist (10 has order4 mod101 and multiplies A into itself). The unknown unrestricted first degree remains between 17 and25.

## Exact portable replays

Multiplicity and output-affinity checks:
```js
const p=101,V=[0,1,9,10,11,90,91,92,100],w=[25,96,24,96,24,24,96,24,96],mod=x=>(x%p+p)%p;
let profiles=[],sumOK=0;
for(let u=0;u<p;u++)for(let v=0;v<p;v++)for(let z=0;z<p;z++){
 let n=V.map((a,i)=>mod(w[i]*(u+v*a+z*a*a)));
 if(n.reduce((a,b)=>a+b,0)!==p)continue;sumOK++;
 if(Math.max(...n)<=19)profiles.push(n);
}
if(sumOK!==47||profiles.length!==4)throw Error("histogram");
for(let n of profiles){
 let m=Array(p).fill(0);V.forEach((a,i)=>m[a]=n[i]);
 let sym=[];
 for(let a=1;a<p;a++)for(let b=0;b<p;b++)if(m.every((v,x)=>v===m[(a*x+b)%p]))sym.push([a,b]);
 if(JSON.stringify(sym)!==JSON.stringify([[1,0],[100,0]]))throw Error("affine");
}
console.log(profiles);
```

Odd polynomial bitset replay:
```js
function scanOdd(p,d){
 let t=(d+1)/2,A=[0,1,9,10,11,90,91,92,100],mod=x=>(x%p+p)%p;
 function inv(x){for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("inv")}
 let J=Array.from({length:(p-1)/2-t},(_,i)=>i+t+1),
 L=J.map(x=>Array.from({length:t},(_,k)=>{
  let i=k+1,n=x,h=i;
  for(let j=1;j<=t;j++)if(j!==i){n=mod(n*(x*x-j*j));h=mod(h*(i*i-j*j))}
  return mod(n*inv(h));
 }));
 function bank(from,len){
  let n=A.length**len,vals=[],v=new Uint8Array(n*J.length);
  for(let a=0;a<n;a++){
   let z=a,word=[];for(let i=0;i<len;i++){word.push(A[z%A.length]);z=Math.floor(z/A.length)}
   vals.push(word);
   for(let j=0;j<J.length;j++){let s=0;for(let k=0;k<len;k++)s+=word[k]*L[j][from+k];v[a*J.length+j]=s%p}
  }return {n,vals,v};
 }
 let split=Math.ceil(t/2),R=bank(split,t-split),B=bank(0,split),W=Math.ceil(R.n/32),mask=new Uint32Array(J.length*p*W);
 for(let j=0;j<J.length;j++)for(let r=0;r<R.n;r++){
  let v=R.v[r*J.length+j];for(let a of A){let sh=mod(a-v);mask[(j*p+sh)*W+(r>>5)]|=1<<(r&31)}
 }
 let result=[],ops=0;
 for(let b=0;b<B.n;b++){
  let off=J.map((_,j)=>(j*p+B.v[b*J.length+j])*W);
  for(let w=0;w<W;w++){
   let m=mask[off[0]+w];
   for(let j=1;j<J.length&&m;j++){m&=mask[off[j]+w];ops++}
   while(m){let bit=31-Math.clz32(m&-m);m&=m-1;result.push([...B.vals[b],...R.vals[32*w+bit]])}
  }
 }
 return {d,result,ops,left:B.n,right:R.n};
}
for(let d of [17,19]){
 let r=scanOdd(101,d);
 if(r.result.length!==1||r.result[0].some(Boolean))throw Error("odd");
 console.log(d,r.ops,r.left,r.right);
}
```

Three archive lenses: [primitive-mode Vandermonde state certificate](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc), [tilted Vandermonde separated-pair trade](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138), [101 rectangle Fourier orbit high-degree census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/littlewood-101-rectangle-fourier-orbit-high-degree-census.md). Abel's signed Burnside corrections and the F6 invariant-family count in previous passes likewise distinguish actual affine equivariance from a symmetric histogram. The fact that every low-degree pointwise candidate would be asymmetric is a concrete obstruction to the usual subgroup constructors. No unrestricted 101 exclusion and no pi-specific digit theorem follow.
