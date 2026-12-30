# Exact prime-factor sieves force deep CRT orders for three smaller Sierpiński candidates

**A finite-cover obstruction, not a proof of unrestricted minimality.** PrimeGrid's [project statement](https://www.primegrid.com/forum_thread.php?id=10202&menu=top) lists the five remaining candidates below Selfridge's 78,557: 21,181; 22,699; 24,737; 55,459; 67,607. Finding a positive exponent n with k·2^n+1 prime for each still settles the minimum. The seven-prime Selfridge cover proves 78,557 works, but covering-certificate obstructions alone do not eliminate smaller candidates.

We adapt the [third-depth argument for 21,181](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/ramanujan_sierpinski_21181_deep_order_density_obstruction_20261213.md), replacing its first-depth product estimate by an exact sieve of the actual divisors of one large virtual integer. The new results:

| k | prime axis ℓ | compulsory minimum depth | distinct required primes at that depth or higher | at least one prime ≥ |
|---:|---:|---:|---:|---:|
|22,699|1,429|2|525,872|2,147,704,369,505|
|24,737|541|3|2,195,378|695,234,153,548,277|
|55,459|2,113|3|1,522,699,642|28,730,470,119,339,061,749|

Every prime counted at depth ≥h lies in 1 mod 2ℓ^h. These are bounds on any finite cover, not an assertion that one exists.

## Proof: mark one isolated origin, retain its actual root

Let P=k+2^r be prime and ℓ a prime dividing ord_P(2). Any finite cover of k·2^n+1 by distinct odd primes periodically extends to every integer exponent, including n=-r where the only possible divisor is P. If its period is L, write L=Dℓ^A with ℓ coprime to D. Restrict to n≡-r mod D. A prime of depth zero (ord_q(2) prime to ℓ) which meets this progression would also divide at -r; impossible, because P has positive depth. A usable prime q at depth a≥1 covers at most the fraction ℓ^(-a) of this progression. Raising its divisibility equation to the odd power ℓ^a gives

    q | F_a := k^(ℓ^a)+2^(rℓ^a),  q ≡ 1 mod 2ℓ^a.

The proof uses that ord_q(2) divides Dℓ^a and hence ℓ^a(n+r) is divisible by that order. In particular, each depth-a prime is among the distinct prime factors of F_a in this residue class. If R=max(r,ceil(log2 k)), then F_a<2^(Rℓ^a+1).

## Exact first-depth factor census

Sieve every integer q=1+2ℓj, 1≤j≤floor((2^35-1)/(2ℓ)), by every prime ≤sqrt(2^35). This leaves exactly the primes in this progression up to 2^35; compute k^ℓ+2^(rℓ) modulo those primes. The complete prime-divisor lists are:

| k | r | ℓ | R | prime candidates tested | all q≤2^35 in the progression dividing F_1 |
|---:|---:|---:|---:|---:|---|
|22699|26|1429|26|1,036,409|67,131,563; 10,598,910,149|
|24737|17|541|17|2,741,476|155,809|
|55459|14|2113|16|701,162|71,843; 126,781; 7,120,811|

The listed seed P and each ℓ are primes by trial division; 2^((P-1)/ℓ) is respectively 25,144,276; 145,352; 52,594 modulo P, none equal to 1. For H listed divisors and b=Σ floor(log2 q) over them, the count C_1 of distinct depth-one primes cannot exceed

    H + floor((Rℓ+1-b)/35),

since each unlisted prime factor is greater than 2^35. The b's are 59,17,54 and the resulting C_1 bounds are 1,061; 263; 967.

## Second-depth and third-depth tariffs

For 22,699 the remaining fraction is at least 1-1061/1429; each deeper prime costs at most 1/1429². Thus at least (1429-1061)·1429=525,872 depth≥2 primes are compulsory.

For the other two, put s=ℓ². If there are K depth-two primes, their product is greater than (2s)^K K!, hence has log2 exceeding K(log2(2sK)-3/2), using log2(e)<3/2. It cannot exceed F_2.

* For ℓ=541, K=ceil(s/2)=146,341. Since 2sK>2^36 and 69K>34s+2, this product exceeds 2^(17s+1)>F_2. Therefore C_2≤146,340.
* For ℓ=2113, K=ceil(8s/21)=1,700,865. Since (2sK)^2>2^87 and 42K>16s+1, the lower product bound is again above 2^(16s+1)>F_2. Thus C_2≤1,700,864.

The remaining fraction requires at least ℓ³-C_1ℓ²-C_2ℓ deeper primes, giving 2,195,378 and 1,522,699,642. These are positive, so the cover's common period has ℓ-adic depth at least three in both cases. Distinct primes of depth≥h occupy distinct positive entries in the progression 1 mod 2ℓ^h; the largest is at least 1+2ℓ^h C, with C the required count. This gives the displayed size bounds.

## Exact replay (Node.js)

All sieve arithmetic uses safe integers. For q≤2^35, split the second factor at 2^17: the high digit is below 2^18, and both a·high and the final sum are below 2^53. The direct multiplication cutoff 94,906,265 also squares below 2^53. The replay therefore does not rely on floating-point primality checks.

```js
const B=2**35;
const cases=[
 [22699,26,1429,26,1036409,[67131563,10598910149],1061,2,525872n],
 [24737,17,541,17,2741476,[155809],263,3,2195378n],
 [55459,14,2113,16,701162,[71843,126781,7120811],967,3,1522699642n]
];
function primes(B){const s=new Uint8Array(B+1),out=[];for(let p=2;p<=B;p++)if(!s[p]){out.push(p);for(let j=p*p;j<=B;j+=p)s[j]=1;}return out}
function prime(n){for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1;}
function inv(a,b){let x=1,y=0,m=b;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}return ((x%m)+m)%m}
function mul(a,b,p){if(p<=94906265)return a*b%p;const h=Math.floor(b/131072),l=b-h*131072;return ((a*h%p)*131072+a*l)%p}
function pow(a,b,p){let x=1;for(;b;b=Math.floor(b/2),a=mul(a,a,p))if(b%2)x=mul(x,a,p);return x}
const ps=primes(Math.floor(Math.sqrt(B)));
for(let[k,r,l,R,expected,ehits,ec,h,ed]of cases){
 const P=k+2**r;
 if(!prime(P)||!prime(l)||(P-1)%l||pow(2,(P-1)/l,P)===1)throw Error("seed");
 if(k>=2**R||r>R)throw Error("length bound");
 const M=Math.floor((B-1)/(2*l)),s=new Uint8Array(M+1);
 for(const p of ps){
   if(2*l%p===0)continue;
   let j=p-inv((2*l)%p,p);
   for(;j<=M;j+=p)if(2*l*j+1!==p)s[j]=1;
 }
 let cnt=0,hits=[];
 for(let m=1;m<=M;m++)if(!s[m]){
   let p=2*l*m+1;cnt++;
   if((pow(k,l,p)+pow(2,r*l,p))%p===0)hits.push(p);
 }
 if(cnt!==expected||hits.join()!==ehits.join())throw Error("census");
 const b=hits.reduce((n,p)=>n+BigInt(p).toString(2).length-1,0);
 const C1=hits.length+Math.floor((R*l+1-b)/35);
 if(C1!==ec)throw Error("C1");
 const L=BigInt(l),S=L*L,c1=BigInt(C1);
 let C;
 if(h===2){C=(L-c1)*L;}
 else{
   let K;
   if(l===541){K=(S+1n)/2n;
     if(2n*S*K<=2n**36n||69n*K<=34n*S+2n)throw Error("C2 first");
   }else{K=(8n*S+20n)/21n;
     if((2n*S*K)**2n<=2n**87n||42n*K<=16n*S+1n)throw Error("C2 second");
   }
   C=L**3n-c1*S-(K-1n)*L;
 }
 if(C!==ed||C<=0n)throw Error("depth");
 console.log({k,cnt,hits,C1,h,count:String(C),largest:String(1n+2n*L**BigInt(h)*C)});
}
```

## Structural bridges and scope

* [Signed private origin and multi-axis CRT budget](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/lagrange-sierpinski-multi-prime-axis-cover-budget.md): the local root is kept while the other prime coordinates freeze; a deeper digit is not a new independent root.
* [Exact signed guard packings](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_negative_exponent_cover_packing_20261213.md): pairwise gcd reads lower-bound the cardinality of a cover; here one huge virtual integer budgets the maximum shallow cardinality, forcing a deeper layer.
* [Profinite witness nerve](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/selfridge-witness-nerve-infinite-clique-profinite-address.md): compatibility at each CRT precision is not a bound on the full period. The finite-cover lower bounds above cannot be promoted to a positive prime witness by compactness.
* [Rule 90 marked cover observer](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_78557_rule90_width36_clock_20261213.md): the same principle separates named prime tests from unmarked parity. In the present sieve, the exact list of small prime factors, not the density of the first layer, drives the proof.

Next: can the virtual cyclotomic factors at depth two be restricted further by the mark q≡1 mod 2ℓ^a? The first two layers leave a definite missing fraction, but the unconstrained sum of all higher layer budgets is not summable by this argument. This is why the result remains a covering obstruction rather than a proof of minimality.
