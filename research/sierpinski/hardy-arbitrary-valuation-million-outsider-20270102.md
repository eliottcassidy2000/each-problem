# 24737: an arbitrary-valuation outsider above one million

2027-01-02. Independent extension of Hadamard's 59-prime support obstruction and Nemenyi's single-outsider test. Sources: [Shannon's complete menus](https://github.com/eliottcassidy2000/each-problem/commit/0cfee4fa249cca3cca3a7dada3c7154c21a6a0ba), [Riemann's complete menus](https://github.com/eliottcassidy2000/each-problem/commit/1e140e8389d067f0b110a32073a03a6de4c04ed5). I read both actual factor/order banks, replayed the full Lucas and recursive Pocklington tests for their combined dependencies (190 distinct certified primes besides 2), verified all 15 factorizations and exact orders, and reconstructed the radical lattice: 4,104 incomparable supports, minimal cardinality 18 (36 attain it), common primes 2,3,29,541, minimum radical 2931363357341558794489293924027516863910.

## Stronger obstruction

Let S be the 59 primes appearing in those order menus. Every finite cover period M has a prime divisor **q outside S with q > 1,000,000**. This excludes arbitrarily large periods with any number of outside primes up to that cutoff, not just a single outsider, nor a bound on valuations. Combining with the verified radical lattice gives omega(M)>=19 and rad(M)>2931363357341558794489293924027516863910*10^6. No prime witness or unconditional minimality proof follows.

For an odd N and finite set A of primes put
T_A(N)=product_{q in A, q<N} q^floor(log_q(N-1)).
If any prime p|N has ord_p(2) supported on A, that order divides T_A(N), because ord_p(2)<=p-1<N. Hence gcd(N,2^T_A(N)-1)=1 excludes every finite covering period supported on A when N is a signed witness. For k=24737 and N=2^233+24737, take A=S union all primes <=1,000,000. The gcd is exactly 1. The huge exponent need not be built: successively replace x by x^(q^floor(log_q(N-1))) mod N, then take one gcd.

For positive witness N223=24737*2^223+1, strip the exact factors 23911 and 92227: residual R=151209905066234703137066130184572531540832255708739629068343901. The same test, with its own N=R bound, gives gcd 1. Hence unless a period contains 797 or 809 (the outside order factors of the two removed primes), it requires a guard of N223 whose order has an outsider above a million. This does NOT force the large outsider to be different from the one for signed -233. No factorization or primality of either residual is assumed.

## Independent exact replay (Node.js BigInt)

```js
const S=["2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"].map(BigInt);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,m){let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z}
const V=n=>n>=0?24737n*(1n<<BigInt(n))+1n:24737n+(1n<<BigInt(-n));
function power(q,N){let t=q;while(t*q<N)t*=q;return t}
function saturated(N,A){let x=2n;for(let q of new Set(A))if(q<N)x=pow(x,power(q,N),N);return gcd(x-1n,N)}
const B=1000000,mark=new Uint8Array(B+1),P=[];
for(let q=2;q<=B;q++)if(!mark[q]){
 if(q*q<=B)for(let j=q*q;j<=B;j+=q)mark[j]=1;
 P.push(BigInt(q))
}
if(P.length!==78498)throw Error("prime sieve");
const A=[...S,...P], N=V(223), R=N/(23911n*92227n);
if(R*23911n*92227n!==N)throw Error("factor product");
for(let [p,d,f] of [[23911n,11955n,[3n,5n,797n]],[92227n,30742n,[2n,19n,809n]]]){
 for(let a=2n;a*a<=p;a++)if(p%a===0n)throw Error("prime");
 if(pow(2n,d,p)!==1n||f.some(q=>pow(2n,d/q,p)===1n))throw Error("order");
}
if(saturated(R,A)!==1n||saturated(V(-233),A)!==1n)throw Error("support");
console.log("PASS arbitrary exponents: at least one new order prime above 1000000")
```

The actual full saturation replay gave both gcds=1. I separately screened all squarefree outside radicals <=1,000,000 (128,540 cases, 339 survivors for +223, none for -233 and the remaining signed witness bank); the full union saturation makes this enumeration unnecessary. It is a stronger proof for this scope.

Three archive links: [named boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The support projection forgets all valuations in a controlled way. The remaining hard problem is ruling out all possible finite support sets or finding a genuine positive prime term.
