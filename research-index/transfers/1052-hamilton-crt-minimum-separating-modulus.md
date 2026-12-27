# Archive transfer 1052 — exact minimum separating modulus versus prime marginal

Source [Opus 2026-03-21 S153](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5), chronological index 788, raw ordinal 789.

## Audit and precise question

The source's labeled n=5 and n=6 Hamilton-count spectra are correct (replayed below). It is not correct to treat the CRT factors of a scalar as independent possible tournament data, to identify a congruence subgroup with a constraint on vertex additions, or to call 2 a unit of Z/2. The multiplicative order of 2 modulo 2 is undefined. The OCF maximum *possible* degree is floor(n/3), not the degree of every tournament; e.g. the transitive tournament has degree zero. Its number of coefficients does not count independent modular channels. The alleged OCR residual modular arithmetic also needs correction: in Q/Z the p-primary decomposition is

4/133 = 5/7 + 6/19 − 1.

The 7-residue is 4*19^(-1)=5 mod7, not 2; 19^(-1) mod7 is 3. The 19-residue is 4*7^(-1)=6 mod19. These are p-primary fractions mod integers, not reductions of a rational number with denominator divisible by p.

Define S_n={H(T): |V(T)|=n}, including all tournaments, and for odd x not in S_n

c_n(x)=min{m>=2 : no h in S_n satisfies h≡x mod m}.

Let c_n^prime(x) restrict m to primes. Both exist (choose a prime larger than every absolute difference). For x in S_n no separating modulus exists. The exact *minimum modulus* is a different question from checking fixed low primes.

## Exact finite census

All distinct H values at n=5..8 are the odd integers from 1 through the maximum, minus the gaps below. Replayed via one representative per isomorphism class up to n=7, extending each by every possible new-vertex contact word. This requires 64,384,3584,58368 extensions at these sizes, respectively. Each candidate H is counted by subset/end-vertex DP. The representative counts at n=3,4,5,6,7 are 2,4,12,56,456. No n=8 isomorphism census is needed.

The rows list each missing x as (x, minimum modulus, minimum prime). In particular the full modulus may be smaller than every separated prime marginal.

- n=5, max=15, |S_n|=7: (7,5,5).
- n=6, max=45, |S_n|=19: (7,7,7), (21,7,7), (35,7,7), (39,21,23).
- n=7, max=189, |S_n|=77: (7,71,71), (21,43,43), (63,43,43), (107,43,43), (119,49,61), (149,43,43), (161,49,83), (163,71,71), (165,51,79), (167,73,73), (169,53,53), (173,55,83), (177,57,89), (179,79,79), (181,59,59), (183,81,97), (185,61,61), (187,83,83).
- n=8, max=661, |S_n|=320: (7,305,331), (21,295,307), (611,295,307), (615,297,311), (617,305,311), (619,299,311), (623,301,313), (625,309,313), (635,307,307), (647,313,313), (655,317,317).

At order 6, 39 has a certificate modulo 21 but both 3 and 7 individually allow its residue. At order 7, 7 needs minimum modulus 71, whereas 21 needs 43. At order 8, 7 needs 305=5*61 while 21 needs 295=5*59. Every smaller modulus admits an actual tournament count congruent to the target. The only odd integer in [1,661] congruent to 7 mod305 is 7 or 617 (both absent); for 21 mod295 the only possibilities are 21 or 611. The two smallest permanent-gap candidates are therefore separated here by *joint* constraints that reach a second explicitly missing value. The smallest prime certificates are 331 and 307.

The minimum *largest prime in a squarefree channel bank* is a third optimization: take the full prefix of odd primes up to P because adding more channels can only help. For x=7,21:
- n=5, x=7: P=5.
- n=6, x=7: P=7; x=21: P=5.
- n=7: P=7 for both, joint modulus 105.
- n=8: P=11 for both, joint modulus 1155. Through 7 (product105) actual H witnesses still exist.
Among primes <=19, at n=8 the smallest cardinality bank for 7 needs three primes (5,7,11 works); for 21 two suffice (17,19). This directly separates minimum product, minimum prime, minimum largest prime, and minimum number of coordinates.

## General certificate lower fence and permanent-obstruction limit

Rédei parity implies that when x is odd, modulus m can be replaced in the covering condition by period lcm(2,m) on the integers. In particular m=2q with q odd gives exactly the same certificate as q and cannot be a minimum. If S_n includes L consecutive odd integers, every m with m/gcd(m,2)<=L gives a representative of every admissible residue modulo m (the progression has exactly that period in its indices). Thus for any forbidden odd x, c_n(x)>L; none of the even moduli up to 2L separate either. At n=8 the full interval 23,25,...,609 has L=294, which explains the jump of the certificate floor independently of any individual obstacle at small primes.

Further, the [short reset-block construction](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/lagrange-short-reset-blocks-hamilton-residue-and-height-floor.md) gives all parity-admissible residues for all sufficiently large strong orders, with a uniform explicit cost. For M=2^r q, q odd, the cited construction costs 2 q 2^max(0,r-1) (2 max(1,r)+ceil(log2 q))+1 and permits every larger order. This cost is <= 2 M (2+2 ceil(log2 M))+1 for M>=2. Indeed q*2^max(0,r-1)<=M and 2 max(1,r)+ceil(log2 q)<=2+2 ceil(log2 M). Consequently at order n **no modulus m satisfying 2m(2+2 ceil(log2 m))+1<=n can separate any odd candidate**, even for strong tournaments. Hence the minimum modulus for any odd x still missing at arbitrarily large n is Omega(n/log n). This is a direct consequence of the earlier exact construction, not a new modular-coverage proof. A fixed finite CRT bank is ultimately worthless as a universal exclusion, since it is just one fixed product. Modular coverage does not establish actual equality H=x. In particular no claim that 7 or 21 is globally absent or that Chan–Pak is proved is made.

## Exact replay

The canonical key sorts vertices by outdegree then minimizes the orientation-bit encoding over every permutation within equal-score cells; this canonicalizes all and only isomorphisms, since isomorphisms preserve scores. Appending every new contact word to the previous representative list covers all n-tournaments: remove the last vertex and relabel the remaining tournament to its representative. The Hamilton DP counts directed permutations using each vertex exactly once, so no spectral or OCF approximation occurs. Full reproducible JavaScript:

```js
function can(a){let n=a.length,deg=a.map(x=>{let c=0;while(x){x&=x-1;c++}return c});let ds=[...deg].sort((a,b)=>a-b),best=Infinity,p=[],u=0;function rec(i){if(i===n){let key=0,k=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++,k++)if(a[p[x]]>>p[y]&1)key+=2**k;best=Math.min(best,key);return}for(let j=0;j<n;j++)if(!(u>>j&1)&&deg[j]===ds[i]){p[i]=j;u^=1<<j;rec(i+1);u^=1<<j}}rec(0);return best}
function H(a){let n=a.length,N=1<<n,d=new Uint32Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let s=1;s<N;s++){let m=s;while(m){let bit=m&-m;m^=bit;let i=31-Math.clz32(bit),v=d[s*n+i];if(v){let t=a[i]&~s;while(t){let b=t&-t;t^=b;d[(s|b)*n+31-Math.clz32(b)]+=v}}}}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
let reps=[[0]],out={1:{classes:1,H:[1]}};for(let n=2;n<=8;n++){let hs=new Set(),keys=new Map(),c=0;for(let a of reps)for(let mask=0;mask<1<<(n-1);mask++){let b=a.map((x,i)=>x|((mask>>i&1)<<(n-1)));b.push(((1<<(n-1))-1)^mask);hs.add(H(b));c++;if(n<8){let k=can(b);if(!keys.has(k))keys.set(k,b)}}out[n]={classes:n<8?keys.size:null,ext:c,H:[...hs].sort((a,b)=>a-b)};reps=[...keys.values()]}
const prime=m=>m>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(m))-1)},(_,i)=>i+2).every(d=>m%d);
for(let n=5;n<=8;n++){let {H}=out[n],S=new Set(H);let least=(x,p)=>{for(let m=2;;m++)if((!p||prime(m))&&H.every(h=>(h-x)%m!==0))return m};let row=[];for(let x=1;x<H.at(-1);x+=2)if(!S.has(x))row.push([x,least(x,false),least(x,true)]);console.log(n,row)}
```

The maximum possible path count at n<=8 is at most 8!, so all arithmetic in this replay fits exactly in the chosen integers.

## Cross-index

- [Buffered bit compiler](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/chan-pak-one-apex-all-modulus-buffered-bit-compiler.md) explicitly separates the two local residue registers; it makes fixed congruence barriers impossible at eventual order.
- [Short reset blocks and height floor](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/lagrange-short-reset-blocks-hamilton-residue-and-height-floor.md) makes the finite certificate cost order-dependent even in a restricted strong class.
- [Joint named-score 2/3/5 selector](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/tournament-strong-named-score-joint-235-unit-selector-odd-connector.md) is a distinct stronger conditioned unit construction: unlike CRT as a scalar identity, it has to implement the simultaneous channels on actual boards.
- [Peer's exact width-four grid certificate](https://github.com/eliottcassidy2000/each-problem/commit/0418fbede24781273e9fd2fd0228eebf3fad0e88) likewise separates pair projections from a joint feasibility constraint; the present CRT examples give a literal arithmetical analogue, not an Erdős #592 transfer.

Searches in the supporting repositories for CRT, congruence, and Hamilton residue did not produce a more specific existing certificate census. Next test: determine the minimum separating modulus for 7 and 21 at order 9 using all 6,880 order-eight isomorphism classes, or derive a stronger interval-coverage bound without census. Neither periodic-rail exclusions nor these finite modular certificates prove the global Chan–Pak conjecture.
