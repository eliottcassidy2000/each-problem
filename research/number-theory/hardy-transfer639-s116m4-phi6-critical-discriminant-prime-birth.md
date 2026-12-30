# S116m4 transfer 639 — critical-prime birth ledger for the Φ6 orbit

Source [S116m4](https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed), full script/output inspected. Its Platonic angle deficits and denominators (1,2,3,5,3) are correct, but using Φ6 on these denominators is a numerical construction, not proof of a curvature or tournament gap. The archive has two explicit orbit slips: the Lucas–Lehmer seed 4 maps to 14, not 7, and f(x)−(x²−2)=3−x. The sequence 2,3,7,43,1807,... is the classical Sylvester sequence; the actual recurrence f(x)=x²−x+1 is the object studied below.

## Two separate prime-birth sequences
For s_0=2, s_(j+1)=f(s_j) gives s_(j+1)−1=s_j(s_j−1), hence s_(j+1)=1+∏_{i=0}^j s_i. Terms are pairwise coprime. Every prime divisor of f(a) other than 3 is 1 mod3 (primitive sixth root), and the valuation of 3 is at most one, as in [the sharp two-sheet overlap law](https://github.com/eliottcassidy2000/each-problem/commit/f3a142106e709518900aef3843769d3bcee4ea30). Thus the Sylvester orbit supplies an elementary infinite chain of distinct Eisenstein-split primes, without asserting that its terms are prime.

A second, distinct sequence controls precisely when modular inverse trees have collisions. Define c=1/2, A_0=1,D_0=2, and

    A_(j+1)=A_j²−A_j D_j+D_j²,
    D_(j+1)=D_j²=2^(2^(j+1)).

Then f^j(c)=A_j/D_j in lowest terms (A_j odd). The first values are 1,3,13,217,57073,3811958497. The A_j for j>=1 are pairwise coprime: modulo an odd prime, once the critical orbit reaches zero, its next value is 1 and it stays there. Since A_(j+1)=N(A_j+D_jω) with coprime coordinates, any prime divisor p≠3 splits in Q(ω). No prime can divide two positive-index A values. This gives a separate infinite prime-birth chain, with one uniquely named critical collision time for each prime.

## The complete discriminant tower
Put F_n(T)=f^{∘n}(T) (iterate, not Fibonacci). Then for n>=1,

    disc(F_n)=(-1)^(2^n(2^n−1)/2) ∏_{j=1}^n A_j^(2^(n−j)).

The sign is negative for n=1 and positive thereafter. Proof: derivative chain rule gives F_n'=∏_{k=0}^{n-1}(2F_k−1), with F_0(T)=T. By multiplicativity of resultants and monicity,

    Res(F_n,2F_k−1) = 2^(2^n)·F_(n-k)(1/2)^(2^k)

(up to the resultant symmetry sign, here +, because 2^n is even). Evaluate F_n at the 2^k roots of F_k(T)=1/2 counted with multiplicity, using the leading coefficient 2. The denominator of each critical value is 2^(2^(n-k)), so its 2^k power cancels 2^(2^n) exactly. Set j=n−k and use the discriminant/resultant relation. In particular for odd p, if p divides A_l, then

    v_p(disc F_n) = 0 for n<l;  2^(n−l) v_p(A_l) for n>=l.

The prime is born once and its discriminant contribution doubles at every later level. The 2-adic discriminant is always a unit. Example: n=1,2,3,4 discriminants are −3,117,2970513,503609154706904337.

## Exact geometric repeated-root count (over characteristic p)
For odd p, if no A_l with l<=n vanishes modulo p then F_n mod p is squarefree. If p divides A_l at the unique l<=n, then its repeated roots are exactly the roots of F_(n−l)(T)=1/2. There are precisely 2^(n−l) DISTINCT such roots over the algebraic closure, each of multiplicity two. The other 2^n−2^(n−l+1) roots are simple.

Indeed a repeat in F_n can only occur when some F_k(T)=c, with k<n. Then F_(n−k)(c)=0, so k=n−l is uniquely forced. The polynomial F_k−c is squarefree: a repeat would give a positive-time return of c to itself before c eventually reaches 0 then 1, impossible since c≠1 in odd characteristic. The quadratic ramification at c has exact multiplicity two because f(c+u)=f(c)+u², and no later derivative vanishes on the path from f(c) to 0 (again by no return to c). Hence each listed root has exactly multiplicity two. In particular the degree of gcd(F_n,F_n') modulo p is exactly 2^(n−l). The named ramification level, not just the aggregate root count, controls the entire tail.

This extends [the Chebyshev simple-first-hit law](https://github.com/eliottcassidy2000/each-problem/commit/d8bc19d0d6d8bda05c5189492ffd5b559b73a2ce) in a direction where collisions really occur. The Chebyshev zero-hit tree had no singular first hits at odd primes; here the critical sequence describes every exceptional prime and every repeated root over the algebraic closure. For nonsingular residue roots Hensel still lifts uniquely; the repeated cylinders need their own arithmetic valuations, not an inferred ordinary Collatz coding.

## Exact replay
Modulo all 53 odd primes through 251 and iterations n=1..8, 424 polynomial-gcd checks give zero mismatches, including 31 cases with positive repeated-root degree. The first four integer discriminants were calculated independently by fraction-free determinant of the Sylvester resultant matrix. The sequence A_1..A_8 was directly checked pairwise coprime.

```js
const A=[1n],D=[2n];for(let i=0;i<8;i++){
 A.push(A.at(-1)**2n-A.at(-1)*D.at(-1)+D.at(-1)**2n);D.push(D.at(-1)**2n)}
function coeff(p,n){let f=[0,1];for(let k=0;k<n;k++){
 let g=Array(2*f.length-1).fill(0);
 for(let i=0;i<f.length;i++)for(let j=0;j<f.length;j++)
  g[i+j]=(g[i+j]+f[i]*f[j])%p;
 for(let i=0;i<f.length;i++)g[i]=(g[i]-f[i]+p)%p;
 g[0]=(g[0]+1)%p;f=g}return f}
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a}
function pgcd(a,b,p){a=trim(a.slice());b=trim(b.slice());
 function inv(v){for(let i=1;i<p;i++)if(v*i%p===1)return i;throw Error("inverse")}
 while(b.length){let c=a.slice(),bi=inv(b.at(-1));
  while(c.length>=b.length){let q=c.at(-1)*bi%p,j=c.length-b.length;
   for(let i=0;i<b.length;i++)c[i+j]=(c[i+j]-q*b[i]%p+p)%p;trim(c)}
  a=b;b=c}return a.length-1}
for(let p=3;p<=251;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 let l=A.findIndex((x,i)=>i>0&&x%BigInt(p)===0n);
 for(let n=1;n<=8;n++){let f=coeff(p,n),d=f.slice(1).map((c,i)=>c*(i+1)%p);
  let pred=l>0&&l<=n?2**(n-l):0;
  if(pgcd(f,d,p)!==pred)throw Error("wrong critical level")}}
```

Three archive lenses: [signed unit-deficit twin completions](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [fixed prime periods and cyclic algebra](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [integral cyclic clock transition](https://github.com/eliottcassidy2000/math/commit/204779437620ef674df58b803de52931e17321b8). Compare [Fermat's finite capacity](https://github.com/eliottcassidy2000/proven-conjectures/commit/d79e648c88d8b156dcd9f4924c40d72846159c96): the critical-prime ledger is a fixed marked birth time and exact modular defect. This is a proof of infinite distinct splitting-prime factors across the respective sequences, not primality of individual future terms, not the count of Fermat primes, and not a dynamical equivalence to Collatz.
