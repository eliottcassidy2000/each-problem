# S7083: every two-base divisor-band plateau is odd, with a Farey carry law

Source: full [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/21_63_147_pythagorean_divisor_plateau_20261208/README.md) and replay.js read; original base index 2381. The source proves seven bands for 3^a7^b at ratio cap 2, Pythagorean decoder (21,63,147)→(21,20,29), Ross subset propagation, and the finite scaled-Mersenne intersection. It suggests a finite antichain of bridge rectangles for other bases. In fact precisely two rectangles suffice at every ratio cap strictly below both bases, with a unimodular constraint.

## Theorem (all exponent boxes)
Let P,Q>1 be multiplicatively independent integers, 1<λ<min(P,Q), α=log(Q)/log(P) irrational, δ=log(λ)/log(P)<min(1,α). For integer a,b≥0 order the distinct sites P^iQ^j, 0≤i≤a, 0≤j≤b; consecutive elements are connected if their ratio is ≤λ. Let p=(u,v) be the first positive v with 0<u−αv≤δ, and m=(w,z) the first positive z with 0<αz−w≤δ. Both exist by density of irrational rotation; u=ceil(αv), w=floor(αz) are positive. Then

    B(a,b)=(a+1)(b+1)
           −(a−u+1)_+(b−v+1)_+
           −(a−w+1)_+(b−z+1)_+
           +(a−u−w+1)_+(b−v−z+1)_+.

For a≥u+w−1 and b≥v+z−1 exactly two corner rectangles are band starts:
i<u, j<z and i>a−w, j>b−v. In particular the plateau is

    B∞=uz+wv=2wv+1=2uz−1,

because **uz−wv=1**. Every such stable two-base plateau is odd; this is a theorem about the sorted ratio bands, not the number of tournament paths.

### Why only two rectangles
A site is a band start iff no smaller site is within its ratio cap. Same-direction nonzero changes cost at least min(P,Q)>λ, so each possible predecessor uses crossed exponents. Positive log displacement of the form u'−αv' in (0,δ] requires u'=ceil(αv'); v'≥v implies u'≥u. Negative displacement analogously uses floor and z'≥z, w'≥w. Thus one minimal pair in each sign dominates every later candidate coordinatewise. The nonstarts are precisely the rectangles i≥u,j≤b−v and i≤a−w,j≥z. Inclusion-exclusion gives the formula, and disjoint corner conditions follow directly when a,b meet the stated thresholds. No separate family of incomparable rectangle generators occurs in this regime.

### Why the determinant is exactly one
The vectors p,m are linearly independent with positive determinant D=uz−wv>0. If D>1, their half-open fundamental parallelogram contains a nonzero integer point r=s p+t m, 0≤s,t<1. Its second coordinate is strictly positive and smaller than v+z, and the linear error E(r)=r₁−αr₂ lies strictly between −δ and δ and is nonzero (irrationality). If E(r)>0, it is strictly smaller than E(p), so by minimality r₂≥v. Equality would imply r=p, since δ<1 determines the first coordinate uniquely, impossible in the half-open parallelogram. Then r−p has second coordinate strictly between 0 and z and error in [−δ,0), contradicting minimality of m. The negative case subtracts m and contradicts minimality of p. In these subtractions a positive second coordinate and |E|<α force a positive first coordinate. This proves D=1 without a Diophantine approximation conjecture.

### The complete downward threshold carry
Keep the actual positive errors e=E(p), f=−E(m). They are unequal by multiplicative independence. As δ decreases just below max(e,f), replace the vector of that larger error with p+m; the other stays. Example e>f: any new positive bridge r with 0<E(r)<e has integer coordinates A p+B m in the now unimodular basis. If A≤0, positivity of E forces B<0, contradicting positive second coordinate. If B≤0, E≥e. Hence A,B≥1 and the smallest possible denominator is v+z, attained by p+m with error e−f. The negative side is symmetric. Repetition is the subtractive Euclidean algorithm on the two errors, and reaches any positive target tolerance (the ordinary Euclidean remainders decrease to zero for irrational ratio). The plateau jumps by exactly 2wz if p is replaced, and 2uv if m is replaced. The error identity ez+fv=1 follows from the determinant and preserves the named widths.

For (P,Q)=(3,7), rational λ in (49/27,3) yields 7 except at and above 7/3, where the earlier plateau is 3; more explicitly:
|λ range|positive p|negative m|plateau|
|---|---|---|---:|
|[7/3,3)|(2,1)|(1,1)|3|
|[49/27,7/3)|(2,1)|(3,2)|7|
|[343/243,49/27)|(2,1)|(5,3)|11|
|[9/7,343/243)|(2,1)|(7,4)|15|
|[19683/16807,9/7)|(9,5)|(7,4)|71|
Threshold inclusivity follows from joining at ratio≤λ. The source's seven-band label is the second rung, not a universal stable count. At λ=2 the formula gives exactly the source 1,3,7,21,N/9,N/3,N. For a≥4,b≥2 the final three are physically realized by 49/63 witness joins and triangles, while the band marks do not supply counts 7 or 21.

A separate physical control comes from [Littlewood's actual strong Moon-minimal reset compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/64fdefbcdb970e8e21c6f459369423135afdf7aa): all 3^a5^b with b≥1 occur in strong boards. Yet the (3,5) valuation grid has plateaus 3,29,41,53 at λ=2,3/2,4/3,5/4. The metric plateau can change drastically while the entire strong Hamilton product carrier stays available; thus it is not an additional path count or a Chan–Pak proof. The [Farey denominator trade test](https://github.com/eliottcassidy2000/each-problem/commit/200df3809dbabfaa3fe02a1b153bd3d728b5f63c) similarly uses literal first denominators, but here the two signed first denominators jointly give an integral basis rather than merely one denominator.

## Exact replay
For λ=c/d rational, comparisons of powers use integers only. 338 parameter choices from ordered distinct primes ≤19 and the seven thresholds below. 57,122 independent sorted exponent-box checks, 14,818 of which verify the odd stable plateau and 338 determinants.

```js
const ps=[2,3,5,7,11,13,17,19], F=[[5,4],[4,3],[3,2],[7,4],[2,1],[5,2],[3,1]];
const pos=x=>Math.max(x,0);let grids=0,stable=0,pars=0;
function bridge(P,Q,c,d){
 let p,m;
 for(let v=1;v<=300&&(!p||!m);v++){
  const y=BigInt(Q)**BigInt(v);let x=1n,u=0;
  while(x<y){x*=BigInt(P);u++}
  if(x===y)throw Error("dependent");
  if(!p&&x*BigInt(d)<=y*BigInt(c))p=[u,v];
  x/=BigInt(P);
  if(!m&&u>1&&y*BigInt(d)<=x*BigInt(c))m=[u-1,v];
 }
 if(!p||!m)throw Error("bound");
 return [p,m];
}
for(const P of ps)for(const Q of ps)if(P!==Q)for(const [c,d] of F){
 if(c>=d*Math.min(P,Q))continue;
 let [[u,v],[w,z]]=bridge(P,Q,c,d);pars++;
 if(u*z-w*v!==1)throw Error("det");
 for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){
  let S=[];
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)S.push(BigInt(P)**BigInt(i)*BigInt(Q)**BigInt(j));
  S.sort((a,b)=>a<b?-1:a>b?1:0);
  const n=S.filter((x,i)=>!i||BigInt(d)*x>BigInt(c)*S[i-1]).length;
  const f=(a+1)*(b+1)-pos(a-u+1)*pos(b-v+1)-pos(a-w+1)*pos(b-z+1)+pos(a-u-w+1)*pos(b-v-z+1);
  if(n!==f)throw Error("formula");grids++;
  if(a>=u+w-1&&b>=v+z-1){stable++;if(n!==u*z+w*v||n%2!==1)throw Error("plateau")}
 }
}
console.log({pars,grids,stable});
```

Atlas-first sources: [divisor symmetry and unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md), [dead-return seam and integral pairing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-dead-return-smith-pairing-register.md). The literal marked bridge survives all exponent boxes; the scalar plateau forgets the geometry outside the two corners.
