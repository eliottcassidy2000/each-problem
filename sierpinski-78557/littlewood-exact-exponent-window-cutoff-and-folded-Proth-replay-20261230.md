# Exact prime-cutoff staircase for the five Sierpiński witness exponents

Let d(B) be the minimum, over positive exponents n_1,...,n_5, of max n_i-min n_i under the requirement that every K_i·2^n_i+1 avoids every prime ≤B, where K=(21181,22699,24737,55459,67607). This is an avoidance statistic, not the minimum for actual prime terms. It is defined whenever such a tuple exists.

**Exact result for all integer cutoffs from 2 through 50,000,000:**

| All-prime cutoff B | d(B) |
|---|---:|
|2|0|
|3–4|1|
|5–12|2|
|13–16|4|
|17–36|11|
|37–72|14|
|73–330|15|
|331–50,000,000|22|

This is a complete cutoff staircase, not a sampled trend or a continuum approximation. It refines the [diameter-22 theorem](https://github.com/eliottcassidy2000/each-problem/commit/d4003911d112c0d95740b7a3915ced0bf061a839), the [integral H3 interval](https://github.com/eliottcassidy2000/each-problem/commit/39db4935e8c116c384d64f5472191ea8be12319a), and the [eleven-prime Boolean gate](https://github.com/eliottcassidy2000/each-problem/commit/95821595e17a89cbd0d2853eaeeb73c5737a2664).

## Proof by two-sided exact certificates

At the first cutoff of each plateau, restrict to the primes in the eleven-prime bank {3,5,7,11,13,17,19,31,37,73,331} that are ≤B. The order periods divide 360, so enumerate every starting residue of a window. For each candidate read the distance from that start to its next allowed exponent. The smallest maximum distance is respectively 0,1,2,4,11,14,15,22. Since every actual prime-divisor bank with cutoff B contains this restricted bank, these are lower bounds on d(B).

At the upper cutoff of each plateau the following positive exponent tuples avoid **all** primes up to that cutoff, not just those with period dividing 360:

| Upper cutoff | Explicit exponent tuple |
|---:|---|
|2|(1,1,1,1,1)|
|4|(2,2,1,2,1)|
|12|(32,30,31,30,31)|
|16|(8,10,7,10,11)|
|36|(212,214,223,214,219)|
|72|(500,502,511,514,507)|
|330|(1412,1414,1423,1414,1427)|
|50,000,000|(268340,268318,268327,268330,268331)|

The last factor-avoidance check is the bounded sieve already proved in the earlier diameter note; the standalone replay below repeats it. These tuples provide exact upper bounds. Since d(B) is monotone, it equals the displayed values throughout each plateau. The first seven witnesses are tiny modular certificates; the eighth is the sharp large-factor-resistant witness that makes 22 a stable plateau across more than seven orders of magnitude in the prime cutoff.

## Replay

```js
const K=[21181,22699,24737,55459,67607],
 P=[3,5,7,11,13,17,19,31,37,73,331],L=360;
function pow(a,b,p){
 let y=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)y=y*a%p;return y;
}
const cases=[
 [2,2,0,[1,1,1,1,1]],
 [3,4,1,[2,2,1,2,1]],
 [5,12,2,[32,30,31,30,31]],
 [13,16,4,[8,10,7,10,11]],
 [17,36,11,[212,214,223,214,219]],
 [37,72,14,[500,502,511,514,507]],
 [73,330,15,[1412,1414,1423,1414,1427]],
 [331,50000000,22,[268340,268318,268327,268330,268331]]
];
for(const [lo,hi,expected,T] of cases){
 const U=K.map(k=>Array.from({length:L},(_,n)=>n)
   .filter(n=>P.filter(p=>p<=lo).every(p=>(k*pow(2,n,p)+1)%p!==0)));
 let m=Infinity;
 for(let n=0;n<L;n++)
  m=Math.min(m,Math.max(...U.map(u=>Math.min(...u.map(x=>(x-n+L)%L)))));
 if(m!==expected||Math.max(...T)-Math.min(...T)!==expected)throw Error("plateau");
 const s=new Uint8Array((hi>>1)+1);
 for(let p=3;p<=hi;p+=2){
  if(s[p>>1])continue;
  if(p*p<=hi)for(let j=p*p;j<=hi;j+=2*p)s[j>>1]=1;
  if(T.some((n,i)=>(K[i]*pow(2,n,p)+1)%p===0))throw Error("upper witness");
 }
 console.log(lo,hi,expected,T);
}
```

The largest multiplication in the prime sieve is below 50,000,000²<2^53, so all operations implement exact integer modular arithmetic; 2 divides none of the terms.

## Direct primality test: the apparent terminal witness is composite

The full prime sieve through one million left just two candidate exponent configurations of diameter 22 with minimum exponent at most 720,720:

    (268340,268318,268327,268330,268331)
    (588380,588358,588367,588358,588371).

The latter was already eliminated by 2,643,947 dividing the 24,737 term at exponent 588,367. Now the former is ruled out directly by a modular-exponent certificate for

    N=22699·2^268318+1.

Its bit length is 268,333. The modular residue

    R = 3^(22699·2^268317) mod N

has bit length 268,331, least 128 bits hexadecimal a6b0f7510ead963c6336118c1a49d68e, and first 32 hexadecimal digits 6567aaed4ccda9145616e15a1953e551. It is neither 1 nor N-1. Thus N is composite, already by the necessary Fermat/Euler condition that for prime N the square of R must be 1. More particularly N≡1 mod4 and N≡2 mod3, so quadratic reciprocity would give (3/N)=-1 for prime N, requiring R=N-1. Since N is also Proth form (22699<2^268318), -1 would have certified primality; the actual exact residue instead rejects it.

**Finite consequence on actual primes:** any simultaneous choice of one prime term for each of the five unresolved multipliers, with minimum exponent ≤720,720, has exponent diameter **at least 23**. The previous global lower bound remains 22. This is not an advance on the distributed project's far larger individual search cutoffs; it is a direct exact check of the last window in this new joint-exponent theorem.

### Fast exact folding reduction

The computation uses a short mixed-radix division formula rather than a large general modular division at every step. Let Q=2^n, N=kQ+1, and 0≤x<N. Split x²=hQ+l with 0≤l<Q; then h=uk+v with 0≤v<k. Exactly

    x² = uN + (vQ+l-u).

Because x≤kQ, we have u≤kQ=N-1, while 0≤vQ+l≤kQ-1=N-2. Thus the signed remainder lies strictly between -N and N and one conditional addition of N if negative suffices. The large power starts at x=3^k mod N and performs n-1 such exact squarings. The replay is Node.js BigInt arithmetic, independent of any probable-prime routines; 13,050 small control squares agreed with ordinary exact modular reduction, and an independent replay of the final 8,317 squarings via ordinary BigInt modulus from the full 260,000-step checkpoint reproduced the entire final residue exactly.

```js
const k=22699n,n=268318n,Q=1n<<n,M=Q-1n,N=k*Q+1n;
const low=x=>(x&((1n<<64n)-1n)).toString(16);
const check={
 20000:"cb816cbcd4e1cc0a",40000:"1c9caaa3630bac4",
 60000:"10b7109352073c56",80000:"f61e6468c12cf346",
 100000:"8a0aa83576f5c7d8",120000:"da4f625aeacadf28",
 140000:"243cc7e10e25e63f",160000:"33b3da850e9d297",
 180000:"bda7a3326afb83a6",200000:"bb0e31dcf7e29369",
 220000:"5fb8de9f7913e1cb",240000:"a5226e78cbb2803a",
 260000:"61bbe24bc5b77904"
};
let x=3n**k%N,y;
for(let j=1;j<Number(n);j++){
 const z=x*x,h=z>>n,u=h/k,v=h-u*k;
 x=(z&M)+(v<<n)-u;
 if(x<0n)x+=N;
 if(x>=N)x-=N; // redundant for valid normalized input, retained as a guard
 if(check[j]&&low(x)!==check[j])throw Error("checkpoint "+j);
 if(j===260000)y=x;
}
const hx=x.toString(16);
if(x===1n||x===N-1n||x.toString(2).length!==268331||
 hx.slice(0,32)!=="6567aaed4ccda9145616e15a1953e551"||
 (x&((1n<<128n)-1n)).toString(16)!=="a6b0f7510ead963c6336118c1a49d68e")
 throw Error("final residue");
// Independent suffix reduction from the retained checkpoint:
for(let j=260001;j<Number(n);j++)y=y*y%N;
if(y!==x)throw Error("suffix");
console.log("composite",hx.slice(0,32),hx.slice(-32));
```

The checked remainder is a direct compositeness certificate. The fold is a mixed-radix carry calculation, comparable with the [same-address Collatz observer discussed in the prime witness nerve](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/selfridge-witness-nerve-infinite-clique-profinite-address.md): the signed carry cannot be forgotten during the update, even though a nonzero final low word alone disproves the Proth condition. This calculation distinguishes the final arithmetic property from the finite local residue banks.

Neither finite window exclusion nor the staircase establishes that any smaller multiplier has a prime term. No unrestricted proof of minimality is claimed.
