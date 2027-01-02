# A finite class-group chart for the noncube predecessor stratum

This is an exact structural alternative to rational factorization, not a completed proof of Erdős #366 or a substitute for the finite box replay. Starting point: [the exact predecessor box and stratification](https://github.com/eliottcassidy2000/each-problem/blob/51a92b9ee16d48421296803892153d78bf4bda19/erdos-366/lagrange-stratified-replay-and-eight-final-residuals.md), where N=x^3 y^4 z^5, y,z positive and yz squarefree, N>1 and x^6 y^11 z^16<=2^200. The pure cube y=z=1 and rational perfect-power cases have separate certificates. Here keep every noncube row, including truly non-perfect-powers; do not assume that N-1 has a factorization over Q[x].

## 1. One named prime ideal per unramified rational prime
Put a=y z^2, A=xyz, alpha=cuberoot(a), K=Q(alpha), and beta=A alpha-1. For a>1, a is cubefree and alpha has degree 3; N_{K/Q}(beta)=N-1. For every rational prime p not dividing 3a, the polynomial X^3-a is separable mod p, and the index of Z[alpha] in O_K is prime to p (its discriminant is -27a^2). A prime ideal above p divides beta only if A is invertible mod p and alpha=A^{-1} in its residue field. This is exactly ONE degree-one prime ideal, if any, in the Dedekind factorization of X^3-a. In particular v_p(N-1)=v_P(beta) at that unique prime. For p|a, p divides N but not N-1, so there is no such prime ideal at all.

It follows that outside 3 the norm is powerful (no exponent one) if and only if the ideal (beta) is powerful outside the primes over 3. The possible exceptional ideal factors over 3 are finitely marked, not silently discarded. Directly, v_3(N-1)!=1 is the necessary and sufficient norm guard at 3. For example if 3 does not divide C=y^4 z^5 and Cx^3=1 mod 3, then Cx^3=1 mod 9 is possible precisely if C=+/-1 mod 9; in that case every admissible x mod 3 lifts to the mod-9 guard, since unit cubes mod 9 are +/-1. This is an all-row arithmetic identity.

## 2. Simultaneous square/cube principalization with a fixed denominator

General lemma for a number field K, ring of integers O. Let I=(beta) be integral and suppose its valuations equal 0 or >=2 except at prime ideals over a fixed finite set S of rational primes. Write
    I = R B^2 C^3,
where R is the product of prime ideals with valuation exactly 1 (above S only), C contains each odd valuation >=3 once, and B takes the remaining half-exponents. All three ideals are integral, R and C squarefree. In the ideal class group use additive class notation r,b,c. Then 2b+3c=-r.

Choose once and for all an integral representative D of every ideal class. Take D representing d=b+2c. The two integral/fractional ideals
    G=B D^3 R^2,        H=C D^(-2) R^(-1)
are PRINCIPAL: their classes are b+3d+2r=4b+6c+2r=0 and c-2d-r=-2b-3c-r=0. Moreover G^2 H^3=I exactly. Choose generators g,h and absorb the resulting unit: if beta=epsilon*g^2*h^3, replace g by epsilon^(-1)g and h by epsilon*h. Therefore
    beta=g^2 h^3,   g in O,   (Norm(D)^2 Norm(R))*h in O.              (2)
Indeed (Norm(D)) is contained in D, and (Norm(R)) in R, so these rational integral multipliers clear every possible fractional ideal denominator. Away from D R, the h-ideal has only valuations 0 or 1. No search over x is used to choose the denominator bank, merely a finite class group and finite products of marked exceptions.

Apply to S={3}. There are at most three primes over 3; R is one of at most eight products, and Norm(R)<=27 since the degree is 3. Thus for each fixed noncube (y,z), there is a finite algebraic bank of denominator integers D0=Norm(D)^2 Norm(R) such that
    xyz alpha - 1 = g^2 h^3,    g in O_K, h in D0^(-1) O_K          (3)
whenever N-1 is powerful. In fact Minkowski's ideal-class bound in signature (1,1) supplies a representative with Norm(D) <= (4/pi)*(3!/3^3)*sqrt(|disc K|) <= (8/(9pi))*sqrt(27)*a, since disc K divides -27a^2. Consequently D0 <= (576/pi^2)*a^2 < 59a^2, an explicit all-row denominator cap independent of x. One may thus use the entire integer bank 1<=D0<59a^2 rather than compute any class group, retaining its finite local prime guards in the converse.

Conversely for ANY bank entry D0, suppose (3) holds, with the literal norm guard v_p(N-1)!=1 for every rational prime dividing 3 D0. Then N-1 is powerful. For every other p, both factors are locally integral and each ideal valuation 2v(g)+3v(h) is either zero or >=2. Taking norm cannot create valuation one. This converse does not depend on knowing R or the exact h-ideal squarefree part. In particular the finitely many extra congruence guards cannot be omitted merely because the square/cube principalization exists.

This translates the unresolved nonperfect-power rows into two coefficient constraints (constant coefficient -1 and alpha^2 coefficient zero in the pure cubic basis) plus the specified alpha coefficient A, with a **field-dependent but x-independent** denominator and a finite rational-prime guard. A genuine height bound or an effective elimination of these coefficient equations is still needed to replace the 2^200 scan; the class group chart is not such a bound. Allowing arbitrary fractional factors without a fixed denominator would make (3) vacuous by Bezout on 2,3.

## 3. Exact row sanity check
The following small exact replay verifies the single-root ingredient and mod-9 guard on cubefree y z^2. There were 52,864 literal root checks and 78 mod-9 guard checks, with no discrepancy. This is not an ideal arithmetic or Lean replay.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const sqfree=n=>{for(let p=2;p*p<=n;p++)if(n%(p*p)===0)return false;return true};
const primes=[];for(let p=2;p<=101;p++)if(!primes.some(q=>p%q===0))primes.push(p);
let rootChecks=0,guardChecks=0;
for(let y=1;y<=12;y++)for(let z=1;z<=12;z++)if(y*z>1&&sqfree(y*z)){
 let a=y*z*z,C=BigInt(y)**4n*BigInt(z)**5n;
 for(let p of primes)if(3*a%p!==0)for(let x=0;x<p;x++){
   let A=x*y*z%p;let N=(A*A%p*A%p)*a%p;
   let roots=0;
   for(let t=0;t<p;t++)if((t*t%p*t%p-a%p+p)%p===0&&(A*t-1)%p===0)roots++;
   if(roots!==Number(N===1))throw Error("root");rootChecks++;
 }
 if(C%3n!==0n)for(let x=0n;x<9n;x++)if((C*x**3n-1n)%3n===0n){
   if(((C*x**3n-1n)%9n===0n)!==([1n,8n].includes(C%9n)))throw Error("3 guard");guardChecks++;
 }
}
console.log({rootChecks,guardChecks});
```

Related concrete source mechanisms: [bounded marked lattice gluing by Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) keeps an integral representative instead of just a rational space; [metagraph Smith diagram](https://github.com/eliottcassidy2000/math/blob/35900f5184070c671727ac058aaa8a5d20d82f02/07-reflections/the-smith-diagram-of-the-metagraph-opus-S307.md) distinguishes a denominator/complexity from the actual support carrier; [named neutral modular charge](https://github.com/eliottcassidy2000/math/commit/34c151531c6fd698d51c0199bfd3745a600a3fd6) keeps literal integral payload constraints through a factorization. These motivate the fixed class representative and finite guard, not deductions between those conjectures.