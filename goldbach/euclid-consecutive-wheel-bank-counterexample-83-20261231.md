# A consecutive Goldbach wheel bank can fail beyond its largest prime

Companion to [Littlewood S639](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a7338bddcff6e84be3dfc957d358f198969b651). Set P a finite set of distinct odd primes, W=prod P, R(n)=prod_{p in P}(p-2+1_{p|n}), r_p=(p-1)/(p-2).

**One-shot collision lemma.** Suppose disjoint nonempty prime sets A,B in P have prod_{A} r_p=prod_{B}r_p and m=min(A union B). Then for every L<=2m-2, there are distinct residues n,n' mod W with R(n+h)=R(n'+h) for every h=0,...,L-1 (for L=1 take a collision of single reads; for L>=2 use the following argument). Choose two distinct marks u,v in [max(0,L-m),min(L-1,m-1)], which contains at least two integers for 2<=L<=2m-2. By CRT set n=-u mod each p in A and -v mod each p in B; swap u,v for n'. At other primes assign equal residues. For every p in the changed bank, each marked residue appears exactly once in the interval, since the marks are <p and >=L-p. At u, the local ratio R(n+u)/R(n'+u) is prod_A r_p/prod_B r_p=1, at v its inverse, and elsewhere 1. Thus the entire consecutive read bank collides. The argument works for arbitrary translations of the consecutive interval. It does not apply to arbitrary nonconsecutive probe designs.

**Explicit counterexample to the all-wheel p_max-1 consecutive conjecture:** 42/41 * 82/81 = 46/45 * 70/69 = 28/27. Thus A={43,83}, B={47,71}, m=43. In the entire primorial wheel through 83, *84 consecutive reads* can fail, so any consecutive universal reconstructing bank needs at least 85 reads, not 82. For L=84 use marks u=41,v=42, other residues zero. Exact BigInt CRT gives
W=133532257844637925677812008996395,
n=132217122824759470199496857102040,
n'=33984664425164215692163186877925.
All 84 outputs agree, and the next one differs:
R(n+84)=13132486762363676638573227585000,
R(n'+84)=12819808506116922432892912642500.

A stronger larger example: A={1249,1549}, B={1297,1481}, both products 3456/3451. On the primorial wheel through 1549, m=1249, so 2496 consecutive reads can fail (minimum >=2497, versus general information lower bound 1548). The verification is cross multiplication in four small integers; the CRT construction need not materialize this primorial.

The factorization identity explaining the four-prime collisions is
r_p r_q=1+1/t iff (p-2-t)(q-2-t)=t(t+1);
more generally r_p r_q=1+a/b (gcd(a,b)=1) iff
(a(p-2)-b)(a(q-2)-b)=b(a+b).
For the 83 witness t=27 and factor pairs (14,54), (18,42) of 756=27*28.

**Finite replay, exact arithmetic.** Among all subset products of primes in (P/2,P] for successive odd primes P<=83, the first collision is P=83 (4654 subset products total including all empty subsets). This is only a census of one-shot collisions in that bank, not a claim that every consecutive bank through 79 is injective. Scanning distinct pair products of odd primes <=2000 with max/min<2 gives 21 pair-pair coincidences with 2m-2>=P-1; the largest ratio (2m-2)/(P-1) among these is 2496/1548 from the displayed 1549 example.

```js
const primes=[];for(let n=3;n<=2000;n+=2)
 if(!primes.some(p=>p*p<=n&&n%p===0))primes.push(n);
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const key=(n,d)=>{const g=gcd(n,d);return n/g+"/"+d/g};
let earliest=null,total=0;
for(const P of primes.filter(p=>p<=83)){
 const Q=primes.filter(p=>2*p>P&&p<=P),M=new Map();
 for(let mask=0;mask<2**Q.length;mask++){
  let n=1n,d=1n;
  for(let j=0;j<Q.length;j++)if(mask>>j&1){n*=BigInt(Q[j]-1);d*=BigInt(Q[j]-2)}
  const k=key(n,d);total++;
  if(M.has(k)&&!earliest)earliest={P,Q,mask,other:M.get(k),k};
  M.set(k,mask)
 }
}
console.log(earliest,total);
const M=new Map(),hits=[];
for(let i=0;i<primes.length;i++)for(let j=i+1;j<primes.length&&primes[j]<2*primes[i];j++){
 const a=primes[i],b=primes[j],s=key(BigInt((a-1)*(b-1)),BigInt((a-2)*(b-2))),v=M.get(s)||[];
 for(const [x,y] of v){const P=Math.max(b,y),m=Math.min(a,x);if(2*m-2>=P-1)hits.push({A:[x,y],B:[a,b],P,L:2*m-2,s})}
 v.push([a,b]);M.set(s,v);
}
hits.sort((a,b)=>b.L/(b.P-1)-a.L/(a.P-1));console.log(hits.length,hits[0]);
```

These are exact local unit counts, not statements about primality. The construction refutes universal consecutive optimality only; nonconsecutive optimal banks and actual Goldbach remain open.

Historical analogies: [literal unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), [domain of finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Cauchy's observer-marked reachable menu is a parallel distinction: local realizability must retain the physical marks, not just marginal counts.
