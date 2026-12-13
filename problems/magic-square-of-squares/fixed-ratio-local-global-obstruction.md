# Fixed magic-square ratios with a local–global obstruction

**Result.** The fixed edge ratio **377:337**, and its partner **357:20**, admit a magic square with nine distinct nonzero square entries over the reals and over every p-adic field, but not over the rationals. Infinitely many such partner classes exist. The global exclusion uses [Drew Carlson, *Edge ratios of 3 × 3 magic squares of squares*, Corollaries 2.3 and 5.5–5.6 and Example 5.7](https://aixiv.online/pdf/2612.02330). The extra step is solubility of the **full five-form system** over every completion, not just solubility of the diagonal covering or passage of specified congruence tests. The unrestricted nine-distinct-squares question remains open.

## The full five-square test

Put a=m²−n², b=m²+n² and H=2b(t²+1), for coprime positive integers m>n. The five values to test are
```
m²+n²t²,  n²+m²t²,  H,  H−8mnt,  H+8mnt .
```
Place the first two at northwest and southeast; divide the last three by four for center, northeast and southwest. The four edge roots, in top, left, right, bottom order, are mt+n, mt−n, nt+m, nt−m. Each magic line sums to 3b(t²+1)/2; the ratio of the signed root sums is m:n for t≠0. The nine entry polynomials have slopes 0 and ±2mn and three distinct leading coefficients n², b/2, m² within each slope class. A parameter whose five tested values are nonzero squares lies in an open square locus at the completion; perturb within it to avoid every zero or collision and t=0,±1. Over the reals, t=2 is in that locus. The partner substitution ((m+n)/2,(m−n)/2,(t+1)/(t−1)) gives the same square reflected left to right, after multiplying all new entries by (t−1)².

## Small places: a finite check with three exceptions

At m=377,n=337 the replay checks all 1,335 primes p<11,000 for a t giving five nonzero square residues. Only 2, 73 and 113 need the following higher-precision witnesses, given as (valuation, unit residue) in form order:

| p | t | Values |
| ---: | ---: | --- |
| 2 | 0 | (0,1), (0,1), (2,1), (2,1), (2,1), units mod 8 |
| 73 | 51,621 | (0,69), (2,19), (0,65), (0,8), (0,49), units mod 73 |
| 113 | 12,239 | (0,16), (0,2), (0,36), (0,72), (2,7), units mod 113 |

The valuations are even and the units are squares. The tests persist if m,n stay congruent to the seed modulo M, the product of these small primes with exponent 5 at 2, exponent 3 at 73 and 113, and exponent one elsewhere.

## Large places, including moving resultant primes

Assume all odd prime divisors of b are 1 mod 8. For p≥11,000 dividing mn, use t=1: all reductions are b or 4b, and b reduces to a unit square. For p dividing a use t=0, giving m²,n²,4m²,4m²,4m² modulo p. If p divides b, use a root of t²+1 modulo p and lift to t²+1=p^(2L)/(2b), with 2L>v_p(b). This makes H a nonzero square. At the root modulo p the other four forms are ±2m² and ±4m², all unit squares because p≡1 mod 8.

If p does not divide 2mnab, the quadratics are separable. The center is disjoint from the others; the first pair is disjoint, as is the last pair. A cross pair shares at most one root because its two quadratics cannot be proportional (only one has a nonzero linear term). A product of a nonempty subset having even multiplicity at all roots must occupy a cycle in this bipartite overlap graph. It therefore uses all four noncenter forms, and its leading coefficient (2bmn)² is a square. Thus every geometric square-class relation already holds over F_p(t), including at the moving resultant primes.

Adjoin roots of an independent basis of square classes to get a geometrically connected cover of degree D≤32. Tame inertia at any ramified place has order two (over the algebraic closure of the residue field there is only one ramified square class in the local field). There are at most ten branch points and Riemann–Hurwitz gives genus at most 1+3D/2≤49. The Hasse–Weil bound p+1−98√p exceeds 32·11, the maximum number of points above zeros or infinity, for p≥11,000. A remaining point gives five unit squares, which lift to Q_p.

## Global obstruction and infinite family using just the seed prime

For the seed, (r,s)=((m+n)/2,(m−n)/2)=(357,20). The norm N=127849 is prime and 1 mod 8; s≡4 mod 8. Carlson's sign criterion applies, and the replay verifies 2^((N−1)/4)≡−1 mod N. Forget the two additional corner constraints and use X=t² to map the full cover to Carlson's diagonal 2-cover, which has no rational point. In characteristic zero the first three forms have distinct purely imaginary roots, and the last two have opposite nonzero real parts at their roots; the ten roots are distinct. Thus the full cover has genus 49, and its morphism to the smooth projective diagonal covering excludes rational points at branch values and infinity as well.

Let π₀=357+20i, with prime norm N=127849, and let L be its order in (Z[i]/M)×. For exponents j≡1 mod 2L the Gaussian power π₀^j is congruent to π₀ modulo M and has nonsquare norm N^j. The argument of π₀ divided by the real constant π is irrational: π₀/conjugate(π₀) has nonzero Gaussian prime valuations, so is not a root of unity. The progression therefore visits 0<y<x for x+iy=π₀^j infinitely often. Set m=x+y,n=x−y. They are positive, odd and coprime (a common odd prime of x,y would require both conjugate primes dividing the power). Also y≡4 mod 8 and the only odd prime dividing b is N. The same small-place witnesses and uniform large-place argument apply, and Carlson excludes a rational solution for both partners. The reduced ratios are distinct because their norms grow strictly.

## Replay

```js
console.log((function(){

function forms(m,n,t){const b=m*m+n*n,H=2n*b*(t*t+1n),I=8n*m*n*t;
 return [m*m+n*n*t*t,n*n+m*m*t*t,H,H-I,H+I];}
const m=377n,n=337n,lim=11000;
const prime=new Uint8Array(lim).fill(1);prime[0]=prime[1]=0;
for(let p=2;p*p<lim;p++)if(prime[p])for(let j=p*p;j<lim;j+=p)prime[j]=0;
let inspected=0;const failed=[];
for(let p=2;p<lim;p++)if(prime[p]){
 inspected++;const sq=new Uint8Array(p);
 for(let x=1;x<p;x++) sq[x*x%p]=1;
 const a=377%p,b=337%p,A=a*a%p,B=b*b%p,L=2*(A+B)%p,J=8*a*b%p;
 let yes=false;for(let t=0;t<p;t++){
  const z=t*t%p,H=L*(z+1)%p,I=J*t%p;
  if(sq[(A+B*z)%p]&&sq[(B+A*z)%p]&&sq[H]&&sq[(H-I+p)%p]&&sq[(H+I)%p]){yes=true;break;}
 }if(!yes)failed.push(p);
}
if(inspected!==1335||failed.join()!=="2,73,113")throw Error([inspected,failed]);
const witness=[];
for(const [P,T] of [[2,0],[73,51621],[113,12239]]){
 const p=BigInt(P),rows=forms(m,n,BigInt(T)).map(x=>{
  if(x===0n)throw Error("zero witness");let v=0;while(x%p===0n){x/=p;v++;}
  const c=P===2?8n:p,u=Number((x%c+c)%c);
  if(v%2||!(P===2?u===1:Array.from({length:P-1},(_,i)=>i+1).some(i=>i*i%P===u)))throw Error([P,T,v,u]);
  return [v,u];
 });
 witness.push([P,T,rows]);
}
const N=127849;for(let d=2;d*d<=N;d++)if(N%d===0)throw Error("seed prime");
let e=(BigInt(N)-1n)/4n,g=2n,z=1n;
while(e){if(e&1n)z=z*g%BigInt(N);g=g*g%BigInt(N);e>>=1n;}
if(z!==BigInt(N)-1n)throw Error("quartic symbol");
return {inspected,failed,witness,quarticSymbol:String(z),bound:11001-98*Math.sqrt(11000)-352};


})());
```
