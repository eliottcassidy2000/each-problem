# Critical-period polynomials: exact prime-power trace layers and Frobenius sign

Conversation chunk 96 (36731–36976) read in full. Its binary Mandelbrot critical parameter clock, exact periods 6 and 7, and Zsigmondy subfield geometry motivate the following prime-power and arithmetic-discriminant extension of the archived binary Artin–Schreier routing theorem. The characteristic-two exact degree/trace theorem is already in the archive; the extension and sign computation below are the new mathematical steps, not a claim of literature priority.

Fix a prime p, a≥1, q=p^a. Over Z define P_1(c)=c, P_(n+1)=P_n^q+c, the critical orbit of z↦z^q+c. Write C_n for the monic exact critical-period factor (product over parameters whose 0 has least return n).

## Trace factorization at the characteristic prime

Modulo p, P_n(c)=Σ_(i=0)^(n−1)c^(q^i), with derivative one. Thus the integer P_n is squarefree, its roots are algebraic integers, and exact period is a Galois-invariant subdivision of them, giving monic integer factors P_n=∏_(d|n)C_d. Reduction preserves disjointness of these factors since P_n mod p is squarefree.

For a c of exact degree d over F_q, P_n^q−P_n=c^(q^n)−c, so a return requires d|n. For n=kd, P_n=k Tr_(F_(q^d)/F_q)(c). Consequently the exact critical period is d if the minimal-field trace is zero, pd otherwise. Thus C_n mod p, viewed over F_q, factors into precisely the degree-n trace-zero irreducibles and, if p|n, degree-(n/p) trace-nonzero irreducibles. The statement concerns literal finite-field factors, not real periodic critical parameters.

For a degree d define T_d=Σ_(e|d) μ(d/e)q^e and B_d=Σ_(e|d,p∤d/e) μ(d/e)(q−1)q^(e−1). Then T_d counts exact-degree elements and B_d counts those with nonzero trace. Indeed the trace on the subfield F_(q^e) scales its surjective trace by d/e; the nonzero constraint contributes zero if p divides d/e, and otherwise (q−1)q^(e−1). Möbius inversion over subfields gives the formulas. Exact C_n factors over F_q have (T_n−B_n)/n factors of degree n and B_(n/p)/(n/p) factors of degree n/p when p divides n.

At q=2,n=6 the 27 critical parameters give four sextic factors and one cubic factor; n=7 gives nine septic factors on 63 parameters. At n=12 the 2010 parameters give 165 degree-12 and five degree-6 factors. This is a different arithmetic mechanism from the absence of a primitive prime at 2^6−1, although the named subfields now match exactly.

## Frobenius permutation sign, including discriminants

The root space of P_n mod p is ker Tr_(F_(p^(an))/F_(p^a)), dimension D=a(n−1) over F_p. The map sigma:x↦x^p acts on the ambient field and on its trace quotient. On F_(p^m), sigma has minimal and characteristic polynomial X^m−1: any lower-degree linear relation over F_p would give a nonzero polynomial of degree less than p^m vanishing on the entire field. Thus det sigma=(-1)^(m−1). Equivariance of trace and surjectivity (its polynomial is nonzero of degree less than the field size) give determinant (-1)^(a(n−1)) on the kernel.

For p odd, a linear automorphism on F_p^D has permutation sign equal to the quadratic character of its determinant. Elementary transvections are unions of odd-length p-cycles; scaling one coordinate has sign that of multiplication by the scalar on F_p, repeated p^(D−1) times, an odd number. The latter sign is its quadratic character by cyclicity of F_p^×. These operations generate GL_D. Hence sigma's permutation sign on P_n is negative iff p≡3 mod4, a odd, n even. Since signs on P_n multiply over d|n, Möbius inversion modulo 2 puts the negative sign on **exact period 2 only** in this case: Σ_(d|n)μ(n/d)(d−1)=φ(n) for n>1, and only φ(2) is odd.

For p=2, every linear permutation of an F_2 space of dimension D≥3 is even, since elementary transvections exchange 2^(D−2) pairs. Dimensions 0,1 are trivial. At D=2 the only cases are (a,n)=(1,3) and (2,2). The former has Frobenius of order three, hence even, the latter trace kernel is F_4 and Frobenius swaps its two nontrivial elements, hence odd. Therefore sigma is odd on P_n exactly when (a,n)=(2,2). Inverting the signs on the divisor poset yields a negative sign on C_n exactly when a=2, n even, and n/2 squarefree. In particular for the ordinary quadratic family q=2 **every exact-period factor has even Frobenius at 2**.

Discriminants are prime-to-p by separability. At odd p the Legendre symbol of disc(C_n) is the sign of the Frobenius permutation: Frobenius carries the Vandermonde product to itself times that sign. At p=2 the splitting over an unramified local extension (simple reduction and Hensel lifting) likewise identifies the Frobenius action on the square root of the discriminant with this sign. An odd discriminant of a monic integer polynomial is 1 mod4 (the usual discriminant identity), and its unramified quadratic character at2 is trivial exactly for residue 1 mod8, nontrivial for 5 mod8. Thus

- q=2: disc(C_n)≡1 mod8 at EVERY period.
- q=4: disc(C_n)≡5 mod8 iff n/2 is an odd or even squarefree integer and n is even; otherwise 1 mod8.
- q=2^a, a≥3: disc(C_n)≡1 mod8 at every period.

These are local square-class statements only: even Frobenius at one prime does not prove the global Galois group is alternating, or control other ramified primes.

## Inheritance and next test

[October Artin–Schreier routing and critical periods](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/artin_schreier_routing_20261020/ARTIN_SCHREIER_AND_CRITICAL_PERIODS.md) already proves the binary degree/trace mechanism and has an intrinsic orbit cut. [Converse midpoint and Mandelbrot period threads](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/converse_midpoint_reach_threads_20261116/THREADS.md) distinguishes component counts from actual carriers. [Monster/Baby Monster Zsigmondy seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) retains the divisor labels 1,2,3,4,6,12. Peer [centered orbit jet](https://github.com/eliottcassidy2000/each-problem/commit/2223e8dad1ab8268ff24dcb8aeac1112b5747a7c) similarly separates a local root observation from its next coefficient; here the representation determinant extracts the exact sign after removing all proper-period sectors. Next: compare the local sign and degree profiles at primes not dividing q, where the critical orbit is no longer additive. No unconditional RH, rational-cycle, or Collatz result.

## Replay

33 finite-field cases, 6,355 actual field elements; checks the minimal degree, trace, literal forward iteration, factor counts, and two Frobenius signs. Fields built by brute-force irreducibility test for these small dimensions. {"cases":33,"points":6355}.

```js
function field(p,m){const digits=(x,n=m)=>{let a=[];for(let i=0;i<n;i++){a.push(x%p);x=Math.floor(x/p);}return a;},mod=x=>(x%p+p)%p,enc=a=>a.reduceRight((z,v)=>z*p+v,0),N=p**m;
function divisible(F,G){let a=F.slice(),d=G.length-1;for(let i=a.length-1;i>=d;i--){let k=a[i];for(let j=0;j<=d;j++)a[i-d+j]=mod(a[i-d+j]-k*G[j]);}return a.slice(0,d).every(x=>!x);}
let F;for(let x=1;x<N;x++){let a=[...digits(x),1];if(!a[0])continue;let ok=true;for(let d=1;d<=Math.floor(m/2)&&ok;d++)for(let y=1;y<p**d;y++){let g=[...digits(y,d),1];if(g[0]&&divisible(a,g)){ok=false;break;}}if(ok){F=a;break;}}if(!F)throw Error("field");
const add=(x,y)=>enc(digits(x).map((v,i)=>mod(v+digits(y)[i]))),mul=(x,y)=>{let a=digits(x),b=digits(y),c=Array(2*m-1).fill(0);for(let i=0;i<m;i++)for(let j=0;j<m;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);for(let i=c.length-1;i>=m;i--){let k=c[i];for(let j=0;j<=m;j++)c[i-m+j]=mod(c[i-m+j]-k*F[j]);}return enc(c.slice(0,m));},pow=(x,k)=>{let a=1;while(k){if(k%2)a=mul(a,x);x=mul(x,x);k=Math.floor(k/2);}return a;};return{N,add,pow};}
function mu(n){let a=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;if(n%p===0)return 0;a=-a;}return n>1?-a:a;}
function count(q,p,d){let t=0,b=0;for(let e=1;e<=d;e++)if(d%e===0){let c=mu(d/e);t+=c*q**e;if((d/e)%p)b+=c*(q-1)*q**(e-1);}return[t-b,b];}
function test(p,a,n){let q=p**a,{N,add,pow}=field(p,a*n),roots=[],exact=[],z=0,b=0;for(let x=0;x<N;x++){let d=1,y=pow(x,q),tr=x;while(y!==x){tr=add(tr,y);y=pow(y,q);d++;}let per=tr===0?d:p*d,first=0,y2=0;for(let k=1;k<=n;k++){y2=add(pow(y2,q),x);if(y2===0&&!first)first=k;}if(first!==(per<=n?per:0))throw Error("period");if(y2===0)roots.push(x);if(first===n){exact.push(x);if(d===n&&tr===0)z++;else if(p*d===n&&tr!==0)b++;else throw Error("type");}}
function sign(S){let seen=new Set(),c=0;for(let x of S)if(!seen.has(x)){let y=x;c++;do{seen.add(y);y=pow(y,p);}while(y!==x);}return (S.length-c)%2;}
let actual=sign(roots),sig=sign(exact),expect=p===2?+(a===2&&n===2):+(p%4===3&&a%2===1&&n%2===0),expExact=p===2?+(a===2&&n%2===0&&mu(n/2)!==0):+(p%4===3&&a%2===1&&n===2);if(actual!==expect||sig!==expExact||z!==count(q,p,n)[0]||b!==(n%p===0?count(q,p,n/p)[1]:0))throw Error(JSON.stringify({p,a,n,z,b,actual,expect,sig,expExact}));return N;}
let cases=0,points=0;for(let [p,a,max] of [[2,1,10],[2,2,5],[2,3,3],[3,1,5],[3,2,3],[5,1,4],[7,1,3]])for(let n=1;n<=max;n++){points+=test(p,a,n);cases++;}
return {cases,points};
```
