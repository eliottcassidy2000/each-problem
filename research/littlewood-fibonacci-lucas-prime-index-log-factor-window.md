# Prime-index Fibonacci and Lucas sieves: disjoint ranks and a logarithmic factor-window barrier
Transfer 801/5413, raw538, [Opus S90bo](https://github.com/eliottcassidy2000/math/commit/4d25a72bc40151969d17278d86267d9c194ecb01). Script and output read. The reported initial coverage19/24 concerns actual primality of F_p or L_p for primes below100; we do not extrapolate that finite coverage. The rigorous question here is how small prime factors can detect composite candidates in either rail.

## 1. Exact prime-index labels

Set F_0=0,F_1=1,L_0=2,L_1=1. For every n:
    L_n²-5 F_n²=4(-1)^n,
    gcd(F_n,L_n)=gcd(F_n,2),
since L_n=2F_(n+1)-F_n and successive F are coprime. The gcd is2 iff 3|n, not iff n even. In particular index3 is the exception to the source's odd-prime coprimality claim. For distinct prime indices p,r the products F_p L_p=F_(2p) and F_r L_r=F_(2r) are coprime, by the strong divisibility identity gcd(F_m,F_n)=F_gcd(m,n): F_2=1. Thus all prime divisor sets in the two-rail bank at distinct prime indices are disjoint, a much stronger statement than the within-index gcd. This is not probabilistic independence of primality.

For every p>=7 prime and every prime q dividing F_p or L_p, q is odd and not5 (for 2 use the exact Fibonacci/Lucas parity period3; F multiples of5 exactly at indices divisible by5, and L_p²=5F_p²-4 gives L_p≠0 mod5). Let chi=(5/q). In the splitting field of x²-x-1 over F_q, write alpha,beta for its distinct nonzero roots and r=alpha/beta. If chi=1 then ord(r)|q-1; if chi=-1, Frobenius exchanges the roots, so ord(r)|q+1. F_p divisible by q iff r^p=1 and L_p divisible by q iff r^p=-1. The root ratio is not1; r=-1 is impossible since alpha+beta=1. Exact orders are therefore p and 2p, respectively.

The two rails have finer factor residue conditions:

* F_p: q≡1 mod4, because p odd gives F_p=F_((p-1)/2)²+F_((p+1)/2)² with coprime summands. In addition q≡chi mod2p (both sides odd), giving q≡1 or 2p-1 mod4p.
* L_p: chi=1, by 5F_p²≡4 modq. Hence q≡1 mod2p and q≡±1 mod5.

Both rails have no divisor q<2p-1; F may meet 2p-1, L starts at 2p+1. In particular the two rails CANNOT BOTH have a prime divisor at most 4p for p>=7. The only eligible F factor in that range is 2p-1 and the only eligible L factor is 2p+1; one of these is divisible by3. This is a rigorous short-factor anti-overlap, whereas actual primality of the two exponentially large terms has no known independence theorem.

## 2. Uniform logarithmic sieve window

Let P grow and take prime indices p in [P,2P]. Let B(P,K) count those for which at least one rail has a prime factor q<=Kp, where K>=1. Then

    B(P,K) = O(K P/(log P)^2),

with absolute implied constant. Thus for any fixed epsilon>0, for a relative 1-o(1) of prime indices p, BOTH terms are free of all prime factors <=p(log p)^(1-epsilon). In particular a finite collection of small-factor tests cannot substantiate the reported 80% initial coverage or its complement.

Proof: by Section1 eligible factors are q=kp±1 with even k, 2<=k<=K+1; taking the union over k and both signs is an upper bound regardless of whether the factor condition holds. Use the uniform two-linear-form prime upper-bound sieve for forms x,kx±1 (e.g. [Ford, Sieve methods, theorem 2.5](https://ford126.web.illinois.edu/sieve2023.pdf#page=19), which gives constants depending only on the number of forms). The local prime r divides k gives one forbidden residue, otherwise two. Since k even there is no obstruction at2, and for r>=3 the singular series is bounded by an absolute constant times
    g(k)=prod_{r|k, r>=3}(r-1)/(r-2).
The number of prime p in the shell for each such k is O(g(k)P/log²P). Expanding g(k) over its odd squarefree divisors gives
    sum_{k<=H} g(k) <= H prod_{r>=3}(1+1/[r(r-2)]) = O(H),
because the sum of 1/r² converges. This completes the bound, including uniformity in K. The prime number theorem then supplies the stated relative density. The same conclusion holds replacing p(log p)^(1-epsilon) by any o(p log p) threshold with a uniform little-o coefficient on the shell.

For fixed K, the number of simultaneous factor hits is O_K(P/log³P): the two q's must differ, so use the three distinct linear forms x,kx±1,lx+1 and take the finite union. If the triple is inadmissible, any solution has one form equal to a fixed small obstructing prime, impossible for sufficiently large P. Otherwise the same sieve with three forms applies. This is only a factor-window statement. It does not say that actual composites are rare, since their factors may greatly exceed p log p.

The rank argument generalizes: for any Lucas recurrence U_n(A,B),V_n(A,B) with integer coefficients, nonzero discriminant A²-4B, and B≠0, exclude fixed primes dividing 2AB(A²-4B). The ratio of its two roots modulo every remaining q has order dividing q−chi, and at prime index p a U or V hit forces rank p or2p. The ratio cannot equal ±1 due to the excluded primes. The identical union of affine prime forms therefore bounds the small-prime detections of *any finite family* of such recurrences simultaneously (even the constant in the union bound need not grow with the family, once the fixed exceptional primes are left out). This does not apply to higher-order recurrences without a comparable order theorem, and is not a claim that arbitrary changing discriminants have no exceptional primes.

## 3. Literal small-factor bank replay

Prime indices from four disjoint size-doubling ranges; for K=4,8,16,32,64, the exact numbers of indices with at least one actual factor q<=Kp in either rail are:

    P       #p       K4   K8   K16  K32  K64
    100       21      4    8    11   11   12
    1000     135     22   43    57   64   73
    10000   1033    130  240   300  389  461
    100000  8392    876 1568  2085 2667 3121

At P=100000,K64 rail counts are F=1887,L=1590,both=356. No K4 simultaneous hit occurs, as proved. 78,640 actual modular evaluations on prime affine candidate pairs, not probabilistic primality tests of exponentially large sequence terms. Every actual factor satisfies its stricter rail residues. No claim is made about primality classification beyond the scanned factor cutoff. Reproduce with exact integer Number arithmetic (largest intermediate <3*(12.8 million)^2<2^53):

```js
const lim=12800001,comp=new Uint8Array(lim+1);comp[0]=comp[1]=1;
for(let i=2;i*i<=lim;i++)if(!comp[i])for(let j=i*i;j<=lim;j+=i)comp[j]=1;
function fib(n,q){let a=0,b=1;for(let c of n.toString(2)){let x=a*((2*b-a+q)%q)%q,y=(a*a+b*b)%q;if(c==="0"){a=x;b=y}else{a=y;b=(x+y)%q}}return[a,(2*b-a+q)%q]}
let rows=[],tests=0;
for(let P of [100,1000,10000,100000]){
 let Klist=[4,8,16,32,64],banks=Klist.map(K=>({K,covered:0,F:0,L:0,both:0})),total=0;
 for(let p=P;p<2*P;p++)if(!comp[p]){total++;let F=Infinity,L=Infinity;
  for(let k=2;k<=64;k+=2)for(let s of [-1,1]){let q=k*p+s;if(q>64*p||comp[q])continue;let [f,l]=fib(p,q);tests++;
   if(f===0){let chi=(q%5===1||q%5===4)?1:-1;if(q%4!==1||(q-chi)%(2*p))throw Error("F law");F=Math.min(F,q/p)}
   if(l===0){if((q%5!==1&&q%5!==4)||(q-1)%(2*p))throw Error("L law");L=Math.min(L,q/p)}}
  for(let b of banks){let f=F<=b.K,l=L<=b.K;b.F+=f;b.L+=l;b.both+=f&&l;b.covered+=f||l}
 } rows.push({P,total,banks})
}console.log(tests,rows);
```

## 4. Archive integration and limits

The archive's 80% observation is strictly finite. In its general Pell formula the correct sign is L_n²=5F_n²+4(-1)^n. F_p and L_p are both large ~phi^p but no justified independent-primality law follows from coprimality. The binary limit does not turn Mersenne numbers into primes at every prime index (p=11 gives 2047=23×89). The logarithmic factor-window theorem shows a structural reason why a low-order observer can miss practically all large-index composite information, analogous to the finite Mobius observer obstruction. It gives no positive density or infinitude of Fibonacci or Lucas primes.

Three archive lenses: [Lucas prime-index Pisano split at 521/384](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/hadamard-lucas-prime-index-pisano-split-521-384-20261223.md) retains actual order; [projective Fibonacci rail and Schur palette](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/hardy_schur_palette_fibonacci_and_fermat_cubic_20261214.md) sees the finite-field projective orbit; [golden quintic two-dilation phase](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/fibonacci_dyadic_two_dilation_20261203/README.md) distinguishes splitting from cancellation. The peer's [adaptive Mobius observer](https://github.com/eliottcassidy2000/each-problem/commit/b6103fcb82b4c73309ffb9a826d32f938d963b24) distinguishes finite adaptive gain from the asymptotic information exponent. Here the small-factor barrier holds for a whole bank without regard to its adaptive ordering. Can finer congruence restrictions or a large-sieve estimate for prime-index ranks push this barrier beyond p log p without conjectural distribution of Lucas ranks?
