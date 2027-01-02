# Disjoint marked negative fibers give a quantitative lower bound on covering-bank size

Companion to [smooth odd-order cover exclusion](https://github.com/eliottcassidy2000/each-problem/commit/5eb5a3346aa92c3520076fecb50048509c979fdf). Let L_B=lcm(positive odd d<=B), and N_m=k+2^m. A mark is certified if gcd(N_m,2^(2^J L_B)-1)=1 at J=bitlength(N_m). This excludes all prime factors of N_m whose order has odd part dividing L_B.

**Packing lemma.** Suppose marks m_1,...,m_s are certified and their N_m are pairwise coprime. Every finite covering prime bank for k must include at least s DISTINCT primes whose orders have odd prime-power divisors exceeding B. Proof: take M the lcm of the bank's orders. For each marked m choose positive n≡-m mod M. Coverage supplies some bank prime dividing N_m. Pairwise coprimality forces those primes to be different; certification forces the odd-order condition. Each selected prime thus covers at most 1/(B+1) of the full integer period (this by itself is not an upper bound on the density of all other guards).

An automatic coprimality criterion needs no gcd loop: if two distinct marks have odd part of their difference dividing L_B, any common prime divisor of N_m,N_{m'} divides 2^|m-m'|-1, so its order has odd part dividing L_B, contradiction. In particular marks in one residue class modulo 2^a in an interval of diameter <2^a(B+1) are pairwise coprime once individually certified.

**Exact census B=1023, 1<=m<=4096:** the numbers of certified marks for k=21181,22699,24737,55459,67607 are respectively **31,13,43,60,12**; every bank is in a single class mod4 (the spacing criterion proves pairwise coprimality), also independently checked by literal pair gcds. Here are the actual complete lists and prefilter candidate counts (m in ascending order):
```
21181  screened 41  certified 31: 28,52,172,196,268,292,316,820,940,988,1132,1516,1732,1828,1900,1996,2020,2116,2140,2356,2452,2548,2572,2620,2836,3172,3460,3772,3892,4012,4036
22699  screened 18  certified 13: 26,1250,1322,1610,1682,2402,2618,2906,2978,3050,3338,3698,3770
24737  screened 49  certified 43: 137,209,233,257,353,449,569,617,809,857,1217,1289,1409,1457,1649,1673,1697,1913,2009,2033,2057,2129,2177,2249,2297,2537,2633,2729,2777,2897,3113,3137,3209,3233,3329,3377,3449,3473,3569,3833,3857,3929,4073
55459  screened 69  certified 60: 14,50,266,314,374,422,482,554,566,590,626,674,734,746,842,854,962,1022,1166,1310,1346,1382,1490,1502,1562,1634,1754,1814,1826,1850,2066,2174,2186,2222,2246,2366,2534,2570,2606,2654,2762,2822,2834,2942,3014,3086,3110,3182,3194,3290,3434,3626,3650,3734,3794,3842,3914,4010,4046,4082
67607  screened 12  certified 12: 189,1309,1549,1773,2029,2349,2389,2629,3213,3429,3709,3789
```

These are separate per-k lower bounds. In particular none of the five can possess a finite covering using just seven primes, in contrast to the seven-prime covering of 78557. They also cannot possess a finite covering requiring fewer than the listed numbers of primes specifically with a non-L_1023 odd order. This theorem does not imply no larger finite covering exists; nor does ruling out all finite coverings automatically establish a prime term.

Complete exact BigInt replay of the census. The small-prime prefilter is safe: if p-1 divides a power of 2 times L then any factor p|N_m, p<=100000, causes the final gcd test to fail, because the dyadic part of p-1 is smaller than N_m's bitlength. No factorization of N_m, no probable-prime assumptions, and no historical Proth computations. 
```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
function pow(a,e,n){let y=1n;for(;e;e>>=1n,a=a*a%n)if(e&1n)y=y*a%n;return y}
const B=1023,M=4096;let L=1n;
for(let d=1n;d<=BigInt(B);d+=2n)L=L/gcd(L,d)*d;
const P=100000, mark=new Uint8Array(P+1),ps=[];
for(let p=2;p<=P;p++)if(!mark[p]){
 for(let j=p*p;j<=P;j+=p)mark[j]=1;
 if(p>2){let d=p-1;while(d%2===0)d/=2;if(L%BigInt(d)===0n)ps.push(p)}
}
for(let k of [21181,22699,24737,55459,67607]){
 let survive=Array(M+1).fill(true);
 for(let p of ps){let x=1;for(let m=1;m<=M;m++){x=x*2%p;if((x+k)%p===0)survive[m]=false;}}
 let cand=Array.from({length:M},(_,i)=>i+1).filter(m=>survive[m]),good=[],Ns=[];
 for(let m of cand){let N=(1n<<BigInt(m))+BigInt(k),j=N.toString(2).length,x=2n;
  for(let i=0;i<j;i++)x=x*x%N;
  if(gcd(N,pow(x,L,N)-1n)===1n){
   if(!Ns.every(n=>gcd(n,N)===1n))throw Error("shared factor");
   good.push(m);Ns.push(N)
  }}
 console.log(k,cand.length,good.length,good)
}
```

6308 odd prefilter primes; 189 candidate modular gcd tests; 159 certified negative marks in total. The exact automatic spacing criterion explains the disjointness, not merely a numerical coincidence. A possible route to ruling out every finite cover is to prove unbounded cardinality of such packing banks for a fixed k, or in a different construction. This route still needs an independent step from finite-cover nonexistence to primality.
