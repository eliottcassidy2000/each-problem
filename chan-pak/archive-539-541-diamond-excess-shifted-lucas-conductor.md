# Transfer 539–541: the sharp diamond excess has a shifted Lucas conductor

This answers the extension of [the carousel conductor law](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) to the [diamond-equality spectrum](https://github.com/eliottcassidy2000/each-problem/commit/d167242e079d82b9de1132c72a989673a569ea01). The excess does have strong divisibility, but with the shifted conductor s=(n−5)/2. The **full** second-stratum determinant does not inherit either divisibility law. It has an exact gap-index gcd identity instead.

Let U_0(z)=0, U_1(z)=1, U_(j+1)(z)=zU_j(z)−U_(j−1)(z). Write n=2s+5 and z=x+2. Then

    E_s(x) := R_sharp(x)−R_carousel,n(x) = x²(x+4) U_s(x+2).

Indeed put a=1+x/4, b=x/4, t=sqrt(b/a), λ=(sqrt(a)+sqrt(b))². Its reciprocal is (sqrt(a)−sqrt(b))², with trace z and difference sqrt(x(x+4)). The known defect a^(s+2)·32t³ O_(2s)(t) is therefore
16 sqrt(a) b^(3/2)(λ^s−λ^(−s)), yielding the polynomial identity. One can work in formal radicals or first for real x>0 and then identify polynomials. In particular at x=1 the excess is 5F_(2s), since U_s(3)=F_(2s). At n=21 this is 5·987.

## Shifted gcd and collision law

In Z[z] the recurrence gives (U_j,U_(j+1))=(1), and the addition formula U_(a+b)=U_a U_(b+1)−U_(a−1)U_b for a≥1. Reducing by U_a performs one Euclidean subtraction of indices, because U_(a−1) is a unit modulo U_a. Consequently (U_s,U_t)=(U_g) in Z[z] for g=gcd(s,t). After removing the common factor, the monic quotients are comaximal and their resultant is ±1. The same gcd identity holds in every characteristic and at every integer x.

Thus gcd(E_s(x),E_t(x))=|x²(x+4) U_g(x+2)|, with gcd(0,0)=0. Over characteristic p, writing s=p^a u, q=p^a, the Laurent identity with z=λ+λ^−1 and Frobenius gives

    U_s(z) = (z²−4)^((q−1)/2) U_u(z)^q      (p odd),
    U_s(z) = z^(q−1) U_u(z)^q               (p=2).

In characteristic zero the conductor factors correspond to orders d>2 dividing 2s, with reciprocal roots paired; λ=±1 are the excluded endpoints. In particular the conductor indexing is not the original tournament order. The normalized excess at x=0 and −4 has values s and (−1)^(s−1)s, respectively.

## Full determinant: exact gap-index law, not strong divisibility

Write Q_s(x)=R_sharp(x) including the carousel term, formally allowing s=0. The carousel polynomial is U_(s+3)(z)−U_(s+2)(z) (the same recurrence and initial values R_1=1, R_3=1+x). Thus Q_s also obeys the recurrence with trace z, with

    Q_0=x²+3x+1,     Q_1=2x³+9x²+6x+1=(2x+3)Q_0−(5x+2).

The identity (5x+2)(5x+13)−25Q_0=1 proves that consecutive Q_s are comaximal in Z[x], preserved by the unit-determinant update. For t>s the formula Q_t=U_(t−s)(z) Q_(s+1)−U_(t−s−1)(z) Q_s therefore gives

    (Q_s,Q_t)=(Q_s,U_(t−s)(x+2))    in Z[x].

It specializes to the identical gcd law at any integer x and in any characteristic. The divisor condition now lives on the **difference** of shifted indices and must still meet Q_s, not simply divide s or n. For example at x=1, the full values for orders 7 and 21 are 18 and 15881 (coprime), although 7 divides 21. Nor does shifted strong divisibility hold: the order-7 and order-9 values are 18 and 49, at shifted indices 1 and 2. By contrast their normalized excesses are 1 and 3.

## Exact integer valuation of the normalized excess

For integer x≥1 put Δ=z²−4. At an odd unramified p (p∤Δ), let d be the order of λ² modulo p, in the split or unramified quadratic case. Then v_p(U_s)=0 unless d divides s, in which case it is v_p(U_d)+v_p(s/d). This follows directly by binomial lifting of λ^(2d)−1 in the Laurent quotient; the denominator is a unit. At odd ramified p, the formulas are

    p≥5: v_p(U_s)=v_p(s);
    p=3: zero if 3∤s, and v_3(z²−1)+v_3(s/3) otherwise.

For p≥5 expand U_s via the two roots (z±sqrt(Δ))/2; the j-th correction includes Δ^j binom(s,2j+1), whose valuation exceeds v_p(s) since j>v_p(2j+1). The same proof works at p=3 if v_3(Δ)≥2. In the exceptional case lift first with U_3=z²−1 and use U_(3h)(z)=U_3(z) U_h(V_3(z)), V_3=z³−3z: the new discriminant is ΔU_3². If 3 does not divide s, the repeated-root formula modulo 3 is nonzero.

At p=2 and even z, U_s is odd for odd s, while for even s v_2(U_s)=v_2(z)+v_2(s)−1. Use doubling U_(2h)=U_h V_h: for odd h, V_h/z is odd at even z (its constant after extracting z is ±h), and for even h, V_h=V_(h/2)²−2 has valuation one. At odd z, U_s is even exactly when 3 divides s by its reduction modulo 2. In this case V_3=z(z²−3) has valuation one, so composition at 3 gives v_2(U_s)=v_2(z²−1)+v_2(s/3). To obtain raw excess valuations add those of x²(x+4). These are evaluations of the spectral defect, not Hamilton-path valuations.

## Pinned historical transfer

Manifest rows 539–541; next 542.

- [S90bp: symmetric and antisymmetric power channels](https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0). The even/odd projectors require 2 invertible; ordinary Hamilton count is invariant under taking the converse, not the odd part of a real rapidity. The useful antisymmetry here is specifically λ^s−λ^−s divided by λ−λ^−1.
- [S90bq: solving at a Cayley address](https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde). (sqrt(3)−1)/(sqrt(3)+1)=2−sqrt(3), but it is not 1/(2+sqrt(2)). The actual usable variable change is the reciprocal quadratic trace x+2, not a universal translation between unrelated models.
- [S90br: 987 and the doubling factorization](https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695). F_16=F_4 L_4 L_8=3·7·47 is exact. It now occurs as the normalized degree-21 diamond excess at x=1 because s=8, with no inference from chemistry or a proposed amplituhedron identification.

## Exact replay

The four output columns are excess identities, normalized gcds, full gap-index gcds, and local valuations. The proof is symbolic; these are independent integer checks.

```js
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const choose=(n,k)=>{let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a};
const vp=(a,p)=>{if(!a)return Infinity;let j=0;while(a%p===0n){j++;a/=p;}return j};
const mod=(a,p)=>(a%p+p)%p;
let checks=[0,0,0,0];
for(let x=-10n;x<=20n;x++){
 const z=x+2n,F=x*x*(x+4n),U=[0n,1n];for(let j=2;j<=50;j++)U[j]=z*U[j-1]-U[j-2];
 const V=U.slice(0,31).map((u,s)=>U[s+3]-U[s+2]+F*u);
 for(let s=1;s<=30;s++){let m=s+2,a=0n;
  for(let l=1;l<2*s;l+=2){let j=(l+3)/2;a+=32n*choose(2*s,l)*x**BigInt(j)*(x+4n)**BigInt(m-j);}
  if(a!==4n**BigInt(m)*F*U[s])throw Error("excess");checks[0]++;
  for(let t=1;t<=s;t++){if(gcd(U[s],U[t])!==gcd(U[Number(gcd(BigInt(s),BigInt(t)))],0n))throw Error("strong");checks[1]++;}
  for(let t=0;t<s;t++){if(gcd(V[s],V[t])!==gcd(U[s-t],V[t]))throw Error("full");checks[2]++;}
  if(x<1n)continue;
  for(let p of [2n,3n,5n,7n,11n,13n,17n,19n]){let S=BigInt(s),v;
   if(p===2n){v=z%2n===0n?(s%2?0:vp(z,p)+vp(S,p)-1):(s%3?0:vp(z*z-1n,p)+vp(S/3n,p));}
   else if(mod(z*z-4n,p)===0n){v=p===3n?(s%3?0:vp(z*z-1n,p)+vp(S/3n,p)):vp(S,p);}
   else {let a=1n,b=0n,w=0;do{[a,b]=[mod(-b,p),mod(a+z*b,p)];[a,b]=[mod(-b,p),mod(a+z*b,p)];w++;}while(a!==1n||b!==0n);
    v=s%w?0:vp(U[w],p)+vp(BigInt(s/w),p);}
   if(v!==vp(U[s],p))throw Error("valuation");checks[3]++;
  }
 }
}
console.log(checks);
```
