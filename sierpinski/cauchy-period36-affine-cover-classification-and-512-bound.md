# Period-36 Sierpiński covering classification and a factor-free full-range bound through 512

Eliott's [Dec30 direction](https://app.slack.com/archives/C0CR5PHT4LR/p1798610224462029) asks for minimality of 78557. The [PrimeGrid March 2026 project notice](https://www.primegrid.com/forum_thread.php?id=13913) reports the remaining five multipliers 21181,22699,24737,55459,67607. The linked [prior signed-exponent analysis](https://github.com/eliottcassidy2000/math/commit/2ee8db5170d084cfca1331b311eed027f2cc505d) and [forced-depth analysis](https://github.com/eliottcassidy2000/math/commit/68b33a17a2c73a36c683b56f9e549fbf50f58523) already give FAR stronger necessary period lower bounds for those five, individually. The new work here is a full-range bound for every smaller odd multiplier, plus a complete classification of the short covering clock, not a competing solution of the five remaining prime searches.

## All period-36 weak prime covers

Primes with ord_p(2)|36 are exactly 3,5,7,13,19,37,73,109, since 2^36−1=3^3·5·7·13·19·37·73·109. Their exact orders in this order are 2,4,3,12,18,36,9,36. A prime can cover at most one residue class r_p mod its order (or none), and every possible choice translates to the CRT condition k≡−2^(−r_p) mod p. This directly turns the finite covering classification into a physical phase problem.

**Exact census.** There are 576 inclusion-minimal residue covers from this bank. All have seven primes. Exactly 144 omit each of 19,37,73,109; none omit 3,5,7,13. Translation by Z/36 has free orbits (16 orbits), and the full affine clock n→u n+b, gcd(u,36)=1, has eight orbits of size 72. The least positive odd CRT solution is 78557, with phase vector (0,1,1,11,15,27,3,−1), where −1 means absent. The next smallest CRT representative across inclusion-minimal covers is 322523. This is a statement about this one bank, not the second Sierpiński number globally. The actual Selfridge cover is proper because every listed serving prime is below the smallest positive-exponent term.

Proof and exact replay below. At each search step take the smallest uncovered residue. Any completion must assign an unused prime to that residue. Recurse over all those primes, adding its entire progression. Induction shows no inclusion-minimal cover is missed, because an inclusion-minimal completion cannot finish before all of its primes have been assigned. Deduplication is by the complete phase vector; discard solutions where removing any prime still covers. Finally CRT finds exactly the smallest positive odd k satisfying each vector, and computing the affine images gives the orbit census. No randomness or probable-prime check is used.

```js
const L=36,ps=[3,5,7,13,19,37,73,109],ord=[2,4,3,12,18,36,9,36];
if(3n**3n*5n*7n*13n*19n*37n*73n*109n!==(1n<<36n)-1n)throw Error("factor");
for(let i=0;i<8;i++){let p=ps[i];for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");let x=2%p,j=1;while(x!==1){x=x*2%p;j++}if(j!==ord[i])throw Error("order")}
const masks=ord.map(d=>Array.from({length:d},(_,r)=>{let m=0n;for(let n=r;n<L;n+=d)m|=1n<<BigInt(n);return m})),full=(1n<<36n)-1n,seen=new Set(),B=new Map();
function dfs(mask,used,A){let key=A.join(",");if(seen.has(key))return;seen.add(key);if(mask===full){if(A.every((a,i)=>a<0||A.reduce((u,b,j)=>u|(j!==i&&b>=0?masks[j][b]:0n),0n)!==full))B.set(key,A.slice());return}let n=0;while(mask>>BigInt(n)&1n)n++;for(let i=0;i<8;i++)if(!(used>>i&1)){A[i]=n%ord[i];dfs(mask|masks[i][A[i]],used|1<<i,A);A[i]=-1}}
dfs(0n,0,Array(8).fill(-1));
function CRT(A){let k=1,M=2;for(let i=0;i<8;i++)if(A[i]>=0){let p=ps[i],z=1;for(let j=0;j<A[i];j++)z=z*2%p;let target=0;while((target*z+1)%p)target++;while(k%p!==target)k+=M;M*=p}return [k,M]}
const sorted=[...B.values()].map(A=>[...CRT(A),A]).sort((a,b)=>a[0]-b[0]);
if(B.size!==576||sorted[0][0]!==78557||sorted[1][0]!==322523||sorted.some(x=>x[2].filter(y=>y>=0).length!==7))throw Error("census");
let hist={},orbs=[],gcd=(a,b)=>b?gcd(b,a%b):a,U=Array.from({length:36},(_,i)=>i).filter(x=>gcd(x,36)===1);
for(let a of B.values())hist[ps[a.indexOf(-1)]]=(hist[ps[a.indexOf(-1)]]||0)+1;
for(let a of B.values()){let orb=new Set();for(let u of U)for(let b=0;b<36;b++)orb.add(a.map((x,i)=>x<0?-1:(x*u+b)%ord[i]).join(","));if([...orb].some(x=>!B.has(x)))throw Error("orbit");let key=[...orb].sort()[0];if(!orbs.some(o=>o.key===key))orbs.push({key,size:orb.size,missing:ps[a.indexOf(-1)]})}
if(orbs.length!==8||orbs.some(o=>o.size!==72)||Object.values(hist).some(x=>x!==144))throw Error("orbit count");
console.log({minimal:B.size,seen:seen.size,least:sorted.slice(0,2),hist,orbs});
```

## Full lower-k bound without factoring Mersenne numbers

A finite weak prime cover of common period L exists iff gcd(2^L−1,k·2^n+1)>1 for every n mod L: any common divisor prime has order dividing L, and conversely the union of all primes dividing 2^L−1 is an eligible bank. This equivalence is for weak divisibility, so its failure excludes genuine proper-divisor covers as well. The [old all-k census through 78](https://github.com/eliottcassidy2000/math/commit/4c2a2606f2ad3f927dbc8cd2b226d413afbb3e60) used full factorizations. We can bypass them entirely. All periods ≤512 divide at least one period in 257..512, and coverage is monotone under divisibility of L. Test just those 256 periods against all 39,278 smaller positive odd k. The answer is zero. The exact run made 14,484,916 gcd checks; the longest uninterrupted initial window covered by any tested bank is 118 residues n=0..117, attained uniquely at (L,k)=(360,22699), with n=118 uncovered.

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
let tests=0,maximum=0,top=[];
for(let L=257;L<=512;L++){const M=(1n<<BigInt(L))-1n;for(let k=1;k<78557;k+=2){let q=BigInt(k),success=0;for(let n=0;n<L;n++){tests++;if(gcd(M,q+1n)===1n)break;success++;q*=2n;}if(success>maximum){maximum=success;top=[[L,k,success]]}else if(success===maximum)top.push([L,k,success]);if(success===L)throw Error("COVER "+L+" "+k)}}
if(tests!==14484916||maximum!==118||JSON.stringify(top)!=="[[360,22699,118]]")throw Error("census");
```

The direct gcd method gives a finite-period barrier for all smaller multipliers, including those not in the five outstanding candidates. For a fixed unresolved k, the archived large signed-order bounds already surpass 512 by orders of magnitude. Further progress must be a positive-exponent prime certificate (or a proof not dependent on finite periodic compositeness covers). Existence of a finite covering for every Sierpiński number is not known. The 576 short-cover patterns do not prove unrestricted minimality.

Archive lenses: [signed dual-exponent OR lists](https://github.com/eliottcassidy2000/math/commit/2ee8db5170d084cfca1331b311eed027f2cc505d), [fourth-depth covering orders](https://github.com/eliottcassidy2000/math/commit/68b33a17a2c73a36c683b56f9e549fbf50f58523), [covering bipartite graph and complete small-clock bank](https://github.com/eliottcassidy2000/math/commit/4c2a2606f2ad3f927dbc8cd2b226d413afbb3e60). Related peer analogy: the [nine-site missing-difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) keeps the marked order rather than unmarked low moments; here the phase assignment, not merely the coverage capacity, decides the existence of a weak cover.
