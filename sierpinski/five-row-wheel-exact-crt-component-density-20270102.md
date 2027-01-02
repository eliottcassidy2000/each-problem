# Product-Möbius clock density of the 56 five-row Sierpiński phases

2027-01-02, archive transfer 2461 (codex June22 S110, actual2197). Read actual [totient/tiling script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_totient_tiling_recursion_s110.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_totient_tiling_recursion_s110.out). Its product lattice keeps divisor and Boolean labels separate, and its independent main term explicitly needs a residual estimate. Here the analogous marked-clock computation is exact, with a concrete application to [Lagrange's 56 joint local phases](https://github.com/eliottcassidy2000/each-problem/blob/2a8c64edad1b58074e1d0fe292dc5ec67a5cac08/sierpinski-78557/lagrange-five-row-diameter-and-unique-guard-transversal.md). This is a finite joint avoidance density, not actual prime density.

## Local product law, with no independence guess

Let W=55440, n=r+Wj, coefficients C=(21181*2^22,22699,24737*2^9,55459,55459*2^12,67607*2^13), and row mask a subset of these six marks. For each odd prime p in a finite sieve bank the cycle 2^t mod p has period d=ord_p(2). Mark i either has no forbidden phase or a unique phase t_i mod d with C_i2^t_i=-1 mod p. Write g=gcd(W,d), q=d/g. If t_i-r is not divisible by g, no lift of r is blocked; otherwise solve j congruent to ((t_i-r)/g)(W/g)^(-1) mod q. This describes all blockers exactly. Multiple named blockers with the same q combine by union of forbidden residues.

Connect any two reduced moduli q,q' when gcd(q,q')>1. For a connected component C of this modulus graph define Q_C=lcm(q in C) and H_C=number of residues mod Q_C avoiding all its forbidden classes. The exact density of j surviving all guards is the product H_C/Q_C: different component LCMs are coprime by construction, so this follows from CRT. Within one component no probabilistic factorization occurs. Equivalently H_C/Q_C is the Boolean Möbius sum of 1/lcm of the moduli of each compatible subset of forbidden residue classes, incompatible subsets contributing zero. This is the actual divisor × Boolean product ledger. Direct local enumeration is simpler for small components. More generally use compatible CRT inclusion-exclusion or variable elimination within a component.

## Exact finite test

Independently recompute the 56 base phases r=118 mod360, 0<=r<W by exact gcd of each C_i 2^r+1 against 2^W−1. The masks 47,55,63 occur 14,14,28 times. For ALL odd primes <=1000, enumerate the exact doubling cycles and solve the reduced residue classes above. There are 5,755,194 examined local clock residues in the 56 all-marks computations, with largest component modulus 96,577. The full LCM need not be materialized.

- Conditional density within the 56 phases, demanding *all* allowed marks (including both alternatives at mask63): 891919844278454736094843375465568218381786097469968069374771200000000/8715156460967443783206653256215721319306214350568687779990621977414661, approximately 0.1023412314251723. Unconditional density of starts n in this wheel and surviving all corresponding marks is approximately 0.0001033749812375478.
- Conditional density demanding either complete five-term packet at mask63, rather than both alternatives: 24623688295633202857390401460642422298327116983262789186355200000000/164436914357876297796351948230485307911438006614503543018690980705937, approximately 0.1497455020473252. Unconditional start density is 24872412419831518037768082283477194240734461599255342612480000000/164436914357876297796351948230485307911438006614503543018690980705937, approximately 0.0001512580828760861. This uses the exact two-event inclusion-exclusion on mask63; both alternatives intersect exactly in all six marks.
- All-mark phase means for masks47,55,63 are respectively 0.1154920523868633, 0.1356194126657188, 0.0791267303240535; for the either-alternative interpretation the last rises to 0.1739352715683593. Smallest all-mark density is 0.0655131708540620 at r30358/mask63; largest is 0.1442368369966507 at r50878/mask55.
- These are natural densities in the periodic finite sieve. They are not chances of primality, asymptotic count of prime tuples, or an estimate with independence assumptions about primes.

## Pairwise coprimality is automatic for this finite sieve

A common factor of terms at marks i,h must divide C_i-C_h. Trial factor all 15 differences. Every odd prime factor <=1000 is already excluded. The only larger prime factors across the differences are 1153, 1789, 2539, 3251, 3671, 6163, 258173, 680353, 21694627. For each, literal doubling cycle gives these phase indices (−1 means no phase), and the pair of zero-based coefficient indices it could affect:
- 1153: d=288, t=-1, pairs [[2,1]]
- 1789: d=596, t=-1, pairs [[4,3]]
- 2539: d=2538, t=547, pairs [[4,2]]
- 3251: d=650, t=-1, pairs [[5,0]]
- 3671: d=1835, t=1445, pairs [[3,2]]
- 6163: d=2054, t=2039, pairs [[4,1]]
- 258173: d=6004, t=-1, pairs [[5,3]]
- 680353: d=340176, t=-1, pairs [[2,0]]
- 21694627: d=7231542, t=2138873, pairs [[3,0]]
Every nonempty phase index is incompatible with r=118 mod360 when reduced modulo gcd(W,d); explicitly 2539: gcd=18, t=547, active r count 0; 3671: gcd=5, t=1445, active r count 0; 6163: gcd=2, t=2039, active r count 0; 21694627: gcd=6, t=2138873, active r count 0. Thus no such larger prime is ever a common divisor of the marked terms on these base phases. Pairwise coprimality adds NO density penalty to the above 1000-sieve. The finite bank is automatically sufficient for this auxiliary property (not for prime existence).

## Portable replay

The following code reconstructs the clock components and all densities exactly. Use JS BigInt for large gcd and rational products. The p<=1000 doubling orbit and congruences use exact small integers.
```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
const C=[21181n<<22n,22699n,24737n<<9n,55459n,55459n<<12n,67607n<<13n],W=55440,M=(1n<<BigInt(W))-1n;
let phases=[];for(let r=118;r<W;r+=360){let m=0;for(let i=0;i<6;i++)if(gcd((C[i]<<BigInt(r))+1n,M)===1n)m|=1<<i;if([47,55,63].includes(m))phases.push({r,m})}
function fac(n){if(n<0n)n=-n;let a=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n))while(n%p===0n){a.push(p);n/=p}if(n>1n)a.push(n);return a}
let P=[];for(let p=3;p<=1000;p+=2){if(fac(BigInt(p)).length!==1)continue;let v=[],x=1;do{v.push(x);x=x*2%p}while(x!==1);P.push({d:v.length,bad:C.map(a=>v.findIndex(x=>(Number(a%BigInt(p))*x+1)%p===0))})}
function constraints(r,m){let R=new Map();for(let {d,bad} of P){let g=Number(gcd(BigInt(W),BigInt(d))),q=d/g;if(q===1)continue;for(let i=0;i<6;i++)if(m>>i&1&&bad[i]>=0&&(bad[i]-r)%g===0){let j=0;while((r+W*j-bad[i])%d!==0)j++;let s=R.get(q)||new Set();s.add(j);R.set(q,s)}}return [...R].map(([q,s])=>[q,[...s]])}
function lcm(a,b){return a*b/Number(gcd(BigInt(a),BigInt(b)))}
function components(R){let cs=[];for(let [q,S] of R){let hit=cs.filter(c=>gcd(BigInt(c.Q),BigInt(q))>1n),other=cs.filter(c=>!hit.includes(c));let Q=q,rows=[[q,S]];for(let c of hit){Q=lcm(Q,c.Q);rows.push(...c.rows)}other.push({Q,rows});cs=other}return cs}
function frac(n,d){let g=gcd(n,d);return[n/g,d/g]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function dens(r,m){let n=1n,d=1n;for(let c of components(constraints(r,m))){let k=0;for(let z=0;z<c.Q;z++)if(c.rows.every(([q,s])=>!s.includes(z%q)))k++;n*=BigInt(k);d*=BigInt(c.Q)}return frac(n,d)}
let all=[0n,1n],either=[0n,1n];for(let {r,m} of phases){let f=dens(r,m);all=add(all,f);let h=m===63?add(add(dens(r,47),dens(r,55)),[-f[0],f[1]]):f;either=add(either,h)}
const conditional=f=>frac(f[0],f[1]*56n),global=f=>frac(f[0],f[1]*BigInt(W));console.log(conditional(all).map(String),conditional(either).map(String),global(either).map(String));
let ps=new Map();for(let i=0;i<6;i++)for(let j=0;j<i;j++)for(let p of new Set(fac(C[i]-C[j])))if(p>1000n){let a=ps.get(p)||[];a.push([i,j]);ps.set(p,a)}
for(let [pp,pairs] of ps){let p=Number(pp),d=0,t=-1,x=1,a=Number(C[pairs[0][0]]%pp);do{if((a*x+1)%p===0)t=d;x=x*2%p;d++}while(x!==1);if(t>=0)for(let {r,m} of phases)if(pairs.some(([i,j])=>(m>>i&1)&&(m>>j&1))&&(t-r)%Number(gcd(BigInt(d),BigInt(W)))===0)throw Error("active pair guard")}
```

Connections: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The CRT component split is the exact circumstance under which a product is justified; overlap within a divisor component is kept before projecting to density.
