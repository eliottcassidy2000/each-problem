# Full degree-seven arc census, including Paley 11/13 and the new 17 channel

Source: [December 22 degree-seven small-prime arc bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). It completes p<=7 and explicitly leaves larger primes open. Use its primary period caps, cubic-wrap lemma, and Euclid's degree-six census. **Finite exact all-prime result** below: 116,049 scalar phases, 3,275 coherent-width phases. Stable decimal locks are 91 scalar and 7 coherent. This is a classification of the rational degree-seven arc bank, not a pi-specific approximation result.

## Larger-prime census

For p>7 the inherited bound forces t<=1 and primary denominator p. Weil's complete additive character estimate for degree at most seven (the same standard theorem used in [degree six](https://github.com/eliottcassidy2000/math/blob/c17d1eff37eea1070156523e9f0b825c4c77e5cf/research/euclid-pi-degree-six-polynomial-phase-exact-arc-and-width-census-20261222.md), DOI https://doi.org/10.1073/pnas.34.5.204) together with the real part of character average >=cos(6pi/25)>1/sqrt(2) forces p<72. Thus it remains to check p=11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71. Including the slightly looser endpoint 71 is harmless.

The exact census gives:
- p11: 83 (82 nonzero); 50 tapes with three +1, three -1, five zero values; 30 with four of each sign and three zeros; two Legendre tapes with five of each sign and one zero.
- p13: 3 (zero and ±Legendre).
- p17: **113**, every one of the 112 nonzero words has symbol histogram (4,1,7,1,4) across -2,-1,0,1,2.
- all remaining listed primes: only zero.

In particular the seventh-degree threshold introduces a larger 11-register (not just the old Paley row) and an entirely new 17-register. Numerical 11/13/17 connections here concern actual arc functions with named values, not mere occurrence of the integers.

The exact enumeration uses a meet-in-middle lattice of first *values*, not coefficients. Degree<p polynomials interpolate uniquely from the values on 0..7 (0 anchored). Split the seven remaining values into 4+3. At each remaining address j>=8, its value is a linear form in these seven initial values over F_p. Precompute the right-bank vector and, for each j and possible left value, the bitset of compatible right words. Intersect these masks for each left word, retaining precisely the words passing every physical sample. For p=71 the 83,521 left and 4,913 right words cover 410,338,673 full addresses through bitset intersections; there is no random sampling or floating-point root check. All primes use 100% of their interpolation addresses.

## Mixing and decimal lock

The source supplies the small-primary counts 173,145,483,97 in denominator caps 256,243,25,49. Independently replayed. Combine these with 83,3,113 at prime denominators 11,13,17. The CRT mixed bank has exact arc membership by summed extrema <=3/25 separately at each sign, and exact coherent width by sum of individual widths <=3/25. Even though seven primary ranges could have large total extent, an offending sum of positive maxima has a subcombination first crossing 3/25 within twice the arc width (each added maximum is <=3/25); zero is available in every component. CRT realizes that subcombination, so wrap cannot rescue it. Analogously for the negative extrema. The coherent test follows once the scalar test is met.

The full counts are:
scalar 116049; coherent 3275.
This adds 3228 scalar phases over the source's four-small-prime subtotal and adds no coherent phases with support outside 2,3,5. By nonzero support in bit order 2,3,5,7,11,13,17, the scalar counts for masks 0..14 are the inherited ones, mask15=0; added masks are 16:82,17:492,18:656,19:1640,32:2,33:20,34:32,35:156,36:36,64:112. No other mask occurs. In particular the 17-primary register fits only alone. Coherent counts are mask0:1,1:86,2:90,3:1248,4:150,5:500,6:600,7:600, all others zero.

Count original vectors surviving each successive times-ten step, including step zero:
- scalar: 116049,123,93,91,91,...
- coherent: 3275,15,9,7,7,...

All nonzero 13- and 17-primary words die on the first decimal step (verify the actual symbol set under multiplication by ten); all 5- and 7-primary nonzero words also die. The eventual 91 scalar survivors are the nine period-three ternary phases (including zero) and 82 nonzero 11-primary phases. Every 11 phase changes only sign under times ten, even the non-Legendre words. The coherent seven are exactly the old ternary width bank. None of the nonzero survivors can satisfy Jc=10^D c for any positive D: J is unipotent shift/subtract in Newton coefficients, so J+I invertible at odd p excludes sign reversal; Jc=c forces a linear phase, incompatible with the small arc unless zero. Thus the final obstruction holds even after introducing the new seventh-degree 11-register.

## Exact replay of the new prime inventory

```js
function scan(p){
 let d=7,A=Array.from({length:p},(_,i)=>i).filter(i=>25*Math.min(i,p-i)<=3*p);
 let mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("inv")};
 let J=Array.from({length:p-8},(_,i)=>i+8),
 L=J.map(x=>Array.from({length:d},(_,k)=>{
  let i=k+1,n=1,h=1;
  for(let j=0;j<=d;j++)if(j!==i){n=mod(n*(x-j));h=mod(h*(i-j))}
  return mod(n*inv(h));
 }));
 function bank(from,len){
  let n=A.length**len,vals=[],v=new Uint8Array(n*J.length);
  for(let a=0;a<n;a++){
   let z=a,t=[];for(let i=0;i<len;i++){t.push(A[z%A.length]);z=Math.floor(z/A.length)}
   vals.push(t);
   for(let j=0;j<J.length;j++){let s=0;for(let k=0;k<len;k++)s+=t[k]*L[j][from+k];v[a*J.length+j]=s%p}
  }return {n,vals,v};
 }
 let R=bank(4,3),B=bank(0,4),W=Math.ceil(R.n/32),mask=new Uint32Array(J.length*p*W);
 for(let j=0;j<J.length;j++)for(let r=0;r<R.n;r++){
  let v=R.v[r*J.length+j];
  for(let a of A){let sh=mod(a-v);mask[(j*p+sh)*W+(r>>5)]|=1<<(r&31)}
 }
 let out=[];
 for(let b=0;b<B.n;b++){
  let off=J.map((_,j)=>(j*p+B.v[b*J.length+j])*W);
  for(let w=0;w<W;w++){
   let m=mask[off[0]+w];
   for(let j=1;j<J.length&&m;j++)m&=mask[off[j]+w];
   while(m){let bit=31-Math.clz32(m&-m);m&=m-1;out.push([...B.vals[b],...R.vals[32*w+bit]])}
  }
 }return out;
}
const primes=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];
const large=primes.map(p=>({p,first:scan(p)}));
console.log(large.map(a=>[a.p,a.first.length]));
```

To reconstruct full tapes for combination, recover coefficients from first values [0,...first] by repeated differences mod p, then run the seven successive-difference registers for p steps. The following exact extrema convolution takes the four small-sector tape arrays from the source's replay, along with new 11,13,17 full tapes:
```js
function full(p,v){
 const mod=x=>(x%p+p)%p;let row=[0,...v],c=[0];
 while(row.length>1){row=row.slice(1).map((x,i)=>mod(x-row[i]));c.push(row[0])}
 let T=[];for(let j=0;j<p;j++){
  T.push(c[0]>p/2?c[0]-p:c[0]);
  for(let i=0;i<7;i++)c[i]=mod(c[i]+c[i+1]);
 }return T;
}
// two,three,five,seven from the cited source, each centered numerator tapes
const A=[{q:256,out:two},{q:243,out:three},{q:25,out:five},{q:49,out:seven}];
for(const a of large)if(a.first.length>1)A.push({q:a.p,out:a.first.map(v=>full(a.p,v))});
const Q=A.reduce((s,x)=>s*x.q,1);
function count(k,coh){
 let H=new Map([[Array(2*(k+1)).fill(0).join(","),1]]);
 for(const a of A){
  let M=new Map;
  for(let v of a.out){
   let xs=v.slice(),c=[],valid=true;
   for(let t=0;t<=k;t++){
    let hi=Math.max(...xs)*Q/a.q,lo=-Math.min(...xs)*Q/a.q;c.push(hi,lo);
    if(25*Math.max(hi,lo)>3*Q||(coh&&25*(hi+lo)>3*Q)){valid=false;break}
    xs=xs.map(x=>{let z=((x*10)%a.q+a.q)%a.q;return 2*z>a.q?z-a.q:z});
   }
   if(valid){let z=c.join(",");M.set(z,(M.get(z)||0)+1)}
  }
  let N=new Map;
  for(let [h,n] of H){
   let v=h.split(",").map(Number);
   for(let [m,w] of M){
    let z=m.split(",").map(Number).map((x,j)=>x+v[j]),valid=true;
    for(let j=0;j<z.length;j+=2)if(25*Math.max(z[j],z[j+1])>3*Q||(coh&&25*(z[j]+z[j+1])>3*Q)){valid=false;break}
    if(valid){let key=z.join(",");N.set(key,(N.get(key)||0)+n*w)}
   }
  }H=N;
 }return [...H.values()].reduce((x,y)=>x+y,0);
}
console.log([0,1,2,3,4].map(k=>[count(k,false),count(k,true)]));
```
The extrema trajectory grouping retains every step, so an initial phase that leaves then reenters is not miscounted.

Three archive roots: the [period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2), [ramified Farey fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6), [golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2). Gauss's split-height rank-four compiler is complementary: splitting the literal input vector gives much smaller exact compatibility charts, not a projection onto aggregate frequency. Hadamard's minimal separation masks connect the bitset intersection to the preceding finite-phase witness bank. None of these implications supply the missing special identity for pi.
