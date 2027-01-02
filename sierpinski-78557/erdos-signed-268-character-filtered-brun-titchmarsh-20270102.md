# Signed −268: quadratic-character repair of the Brun–Titchmarsh capacity

This is a correction and strengthening of the valid factorial/wheel capacity bounds in the [signed center program](https://github.com/eliottcassidy2000/each-problem/commit/36f1f993bf51e04589d8a17a76911667fefc0867). In the [previous .8265 calculation](https://github.com/eliottcassidy2000/each-problem/commit/e3b7f38357d11e136cebac9e07c9b89f2b3ac095), the unfiltered application of Brun–Titchmarsh (1.10) loses a factor 2. The primary page [Montgomery–Vaughan, The large sieve, p.121](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=3) explicitly has numerator 2y. The following intrinsic character filter nearly restores the claimed improvement without any unproved prime distribution.

Fix k=21181=59·359, B=2^268, and q=1129999396500264585123436693244641856288315735981, certified prime and a factor of ord_p(2) for every p|k+B by the linked signed-order certificate. In a hypothetical finite cover, freeze all other order axes at n=−268, writing n=−268+Mt, where M is the q-free part of the full period L. No q-free guard meets this slice. For a first-digit noncentral guard p at exact depth one, ord_p(2^M)=q, and ord_p(−B/k)=q, so p divides C=(B^q+k^q)/(B+k)<B^(q−1). It satisfies p=1 mod 2q.

## The repair: a quadratic character in every layer

Since q is odd, the element −B/k is a square modulo p. B is a square, so (−k/p)=1. The discriminant of Q(sqrt(−k)) is −4k because k is squarefree and −k≡3 mod4. Thus the eligible primes in p=1 mod q lie in exactly half the φ(4k) reduced classes modulo 4kq (the character modulo 4k is nonprincipal, and q is coprime to 4k). This is a necessary actual arithmetic restriction, not an independence heuristic.

Let x>4kq. Summing Montgomery–Vaughan (1.10) over these classes, with interval (1,x+1], bounds their count by x/((q−1)log(x/(4kq))). Consequently for J=ceil((q−1)/1000) and every j≥J, setting x=96qj proves the j-th eligible prime exceeds 96qj: we have (q−1)log(24J/k)>96q. For j<J use the trivial distinct rank p_j>2qj. The same argument applies in depth a with q replaced by q^a in the modulus, denominator φ(q^a) and the same character. It is independent of all unknown other axes.

Set K=ceil(827(q−1)/1000). If K depth-one noncentral guards exist, then their product is > (2q)^K K! 48^(K−J+1). By log K!≥K log K−K, the exact lower bound below exceeds (q−1)log B by more than .032294(q−1), contradiction. Thus fewer than .827(q−1) such primes can exist. At least q−K noncentral first-digit cylinders have no depth-one guard; every such cylinder needs q distinct deeper guards, and the cylinders use disjoint primes. Therefore q² divides every covering period and the total guard count is at least q(q−K)+K =
220903464043736456155563006225765464978459786031668708188565238824091975087354968707829149489481,
which is >2.209×10^95.

## Exact rational gate

No floating-point approximation is used for the comparisons. For u in [1,2], use log u =2Σ z^(2j+1)/(2j+1), z=(u−1)/(u+1), with the tail bounded by 2 z^(2N+1)/((2N+1)(1−z²)). Normalize via powers of 2. Replay:

```js
let q=1129999396500264585123436693244641856288315735981n,K=(827n*(q-1n)+999n)/1000n,J=(q-1n+999n)/1000n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function add([a,b],[c,d]){let n=a*d+b*c,e=b*d,z=gcd(n<0n?-n:n,e);return[n/z,e/z]}
function mul([a,b],n){return[a*n,b]}
function lower(n,d,N=18){let a=n-d,b=n+d,z=[0n,1n];for(let j=0;j<N;j++){let e=BigInt(2*j+1);z=add(z,[2n*a**e,b**e*e])}return z}
function upper(n,d,N=18){let l=lower(n,d,N),a=n-d,b=n+d,e=BigInt(2*N+1);return add(l,[2n*a**e*b*b,b**e*e*(b*b-a*a)])}
let l2=lower(2n,1n),u2=upper(2n,1n);
function loglow(n){let e=BigInt(n.toString(2).length-1);return add(mul(l2,e),lower(n,1n<<e))}
let gate=add(mul(loglow(24n*J/21181n),q-1n),[-96n*q,1n]);
let gap=add(add(mul(loglow(2n*q),K),mul(loglow(K),K)),[-K,1n]);
gap=add(gap,mul(loglow(48n),K-J+1n));gap=add(gap,mul(u2,-268n*(q-1n)));
if(gate[0]<=0n||1000000n*gap[0]<=32294n*gap[1]*(q-1n))throw Error("gate");
if(String(q*(q-K)+K)!=="220903464043736456155563006225765464978459786031668708188565238824091975087354968707829149489481")throw Error("count");
```

The elementary fixed wheel offers a simpler independent correction: let W be the product of odd primes ≤97, F=φ(W). For r in p=1+2q^a r, combine the wheel with the quadratic character, giving exactly A=358F admissible residues modulo J0=2·359W (59 is already part of W). Uniform counting gives r_j≥(j−A)J0/A. For K≥.8336(q−1), m=K−A≥1667(q−1)/2000, and the verified integer inequality
(8q J0·1667(q−1))^1667 > (11A·2000)^1667 B^2000
using e<11/4 contradicts the cyclotomic product budget. The BT result above is stronger, but the wheel alone uses no analytic prime-distribution theorem.

Archive lenses: [two-root precision classes](https://github.com/eliottcassidy2000/math/commit/753116cc9d98c3e91f71a750f44c8306f3da4e9d) retain the correct clock; [exact progression folds](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) preserve residue holes; [Pell square delayed lifts](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c) distinguish actual square values from the clock state. Here the character is a genuine extra arithmetic filter on the prime bank. It does not make the all-depth harmonic capacity summable, does not prove absence of finite covers, and does not supply a positive prime witness. Minimality remains open.
