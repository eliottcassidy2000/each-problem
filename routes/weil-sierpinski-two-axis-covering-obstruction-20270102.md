# Two-axis exclusion for Sierpiński covering periods based on 120

AI-assisted partial result, 2027-01-02. This extends the peer one-axis saturation method discussed in the owner's proof thread, and the related [8191 factor-side wheel](https://github.com/eliottcassidy2000/each-problem/commit/05bf4b63f643f175fd546d934187bd34a73c44ed). No claim of primality of a new sequence term.

**Theorem.** For each k=21181,22699,24737,55459,67607 and EVERY two primes p,q (allow repeats or primes dividing 120), and every nonnegative a,b, a covering by prime divisors whose orders of 2 divide L=120 p^a q^b is impossible. Equivalently some positive n satisfies gcd(k2^n+1,2^L−1)=1. This closes the infinite two-axis family, not arbitrary multiprime covering periods and not the smallest-Sierpiński problem.

For any n put N=k2^n+1. For each prime divisor l of N, the residual order d_l=ord_l(2)/gcd(ord_l(2),120). If L covers n, d_l divides p^a q^b for some l. In particular supp(d_l) is contained in S={p,q}. A menu consists of these supports, and every cover axis set must contain at least one menu from each selected n. Keep only inclusion-minimal sets of size <=2 after all menu choices; this loses no possible axis pair, including those containing arbitrary future primes.

Complete factorizations and exact residual orders from the selected n:
- 21181: n=20 gives 161,13367; n=44 gives 11,11,21873,1026973. Only {13367,11} remains.
- 22699: n=22 gives 3,23,43,15487; n=70 gives 3,119,647341,16477447705173; n=118 gives 13,91,1011179,884539,376460569,37264327811. Only {3,13} remains.
- 24737: n=7 gives 151,349; n=31 gives 251,793,832303. Only {151,251},{349,251} remain.
- 55459: n=10 gives 3,7,743; n=34 gives 3,1287538331183; n=46 gives 23,541,26111,10204373. Only {3,23},{3,541},{3,26111} remain.
- 67607: n=11 gives 3,7,41881; n=27 gives 12376,47734. No axis set of size two remains.

Every surviving minimal set already has size two, so there are no additional unknown prime axes. At each residual pair S, take a new exponent n and saturate the powers by q^J<=N−1<q^(J+1) for each q in S. Then L*=120 product q^J includes every possible residual order supported on S, since ord_l(2)<=l−1<=N−1. The literal gcd(N,2^L*−1)=1 rules out ALL exponents a,b for that pair. The exact checks (k,n,S,J):
21181,68,(13367,11),(6,23);
22699,190,(3,13),(129,55);
24737,103,(151,251),(16,14) and (349,251),(13,14);
55459,58,(3,23),(46,16), (3,541),(46,8), (3,26111),(46,5).
All seven gcds equal one. Thus every pair is excluded.

## Exact replay, no probabilistic primality assumptions
Every displayed small factor and every factor of its predecessor is verified by complete trial division; each multiplicative order is checked and stripped exactly. Large N in the final saturation stage does not need factorization.
```js
const rows={
21181:[[20,[83077n,267341n]],[44,[89n,353n,2887237n,4107893n]]],
22699:[[22,[19n,47n,1721n,61949n]],[70,[73n,239n,3884047n,395458744924153n]],[118,[53n,547n,2022359n,95530213n,4517526829n,298114622489n]]],
24737:[[7,[907n,3491n]],[31,[503n,12689n,8323031n]]],
55459:[[10,[181n,211n,1487n]],[34,[37n,25750766623661n]],[46,[47n,19477n,208889n,20408747n]]],
67607:[[11,[19n,29n,251287n]],[27,[198017n,45824641n]]]};
const checks=[
[21181,[13367n,11n],68],[22699,[3n,13n],190],
[24737,[151n,251n],103],[24737,[349n,251n],103],
[55459,[3n,23n],58],[55459,[3n,541n],58],[55459,[3n,26111n],58]];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,m){let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z}
function fac(n){let fs=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n))while(n%p===0n){fs.push(p);n/=p}if(n>1n)fs.push(n);return fs}
function ord(p){if(fac(p).length!==1)throw Error("not prime");let d=p-1n;for(let q of new Set(fac(d)))while(d%q===0n&&pow(2n,d/q,p)===1n)d/=q;if(pow(2n,d,p)!==1n)throw Error("order");return d}
function subset(a,b){return a.every(x=>b.includes(x))}
function reduce(a){let m=[];for(let x of a.sort((a,b)=>a.length-b.length))if(!m.some(y=>subset(y,x)))m.push(x);return m}
let final={};
for(let k of Object.keys(rows)){
 let state=[[]];for(let [n,fs] of rows[k]){
 let N=BigInt(k)*(1n<<BigInt(n))+1n;
 if(fs.reduce((a,b)=>a*b,1n)!==N)throw Error("factor product");
 let D=fs.map(p=>{let o=ord(p);return o/gcd(o,120n)});
 let menus=reduce(D.map(d=>[...new Set(fac(d))]));
 state=reduce(state.flatMap(s=>menus.map(m=>[...new Set(s.concat(m))]).filter(m=>m.length<=2)));
 text({k,n,D:D.map(String),state:state.map(s=>s.map(String))});
 }final[k]=state;
}
for(let [k,S,n] of checks){let N=BigInt(k)*(1n<<BigInt(n))+1n,L=120n,J=[];for(let p of S){let z=1n,j=0;while(z*p<N){z*=p;j++}L*=z;J.push(j)}
 if(gcd(N,(pow(2n,L,N)+N-1n)%N)!==1n)throw Error("saturated gcd");if(!final[k].some(s=>subset(s,S)&&subset(S,s)))throw Error("wrong residual pair");text({k,S:S.map(String),n,J});
}
if(Object.values(final).flat().length!==checks.length)throw Error("uncertified menu");
```

This is a finite certificate for an infinite family of PERIODS, not an infinite family of prime occurrences. The distinction is important: no number of excluded finite periodic wheels ensures a prime term. A sequence could be covered by nonperiodic composite mechanisms or by no particular bounded-support wheel while still containing no primes. To prove 78557 minimal, actual prime witnesses (or a theorem implying their existence) remain required for each of the five k.