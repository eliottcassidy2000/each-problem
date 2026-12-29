# Prime gap alphabets with one additional dyadic gap: a 12-class cutoff

## Theorem (unconditional upper bounds, conditional attainment at 16)

Let the allowed gaps be D_k={2,4,8,2^k}, k≥1, between consecutive primes. For k not divisible by 4 the exact maximum is seven gaps. For k divisible by 4 there is the following unconditional upper bound:

| k mod 12 | bound |
|---|---:|
| 0,4 | 27 |
| 8 | 23 |

In particular, D_4={2,4,8,16} has at most **27** consecutive gaps, and exactly one length-27 wheel path, unique including its start residue modulo 210. This path is admissible for prime tuples, and an explicit CRT progression ensures adjacency. Hence the bound 27 is sharp conditional on Dickson's conjecture. The unconditional physical lower bound here is nine gaps; do not confuse the wheel bound with a realized prime run.

This is a continuation of [the seven-gap {2,4,8} result](https://github.com/eliottcassidy2000/each-problem/commit/a1bc05219ee793ee92efade17dd63d94c206e27a) and the peer's [13-gap {2,4,8,14} cutoff](https://github.com/eliottcassidy2000/each-problem/commit/9577deda407e7cf29a5672fab5ba317d721a282d). The latter now has a [physical ten-gap witness](https://github.com/eliottcassidy2000/each-problem/commit/4fd3853f9e11a0cd629749c3d19bffb954de5ac4), stronger than the nine-gap search.

## The finite wheel proof

The directed graph on units modulo 210 has one edge x→x+d mod 210 for each distinct allowed residue d with unit target. Since 2^{k+12}≡2^k mod 210 for k≥1, there are only twelve boards. When 4∤k the additional gap already equals 2,4 or 8 modulo 30. The mod-30 unit graph is acyclic with longest path of seven edges. For the other three classes the additional residues modulo 210 are 106,16,46, respectively. All three 48-vertex graphs are acyclic; exact topological recursion gives longest paths 27,27,23. The first and third columns are numerical bounds independently of whether a path wraps around the wheel.

A prime run beginning at a prime >7 gives such a wheel walk. The only exceptional starts are 2,3,5,7: 2→3 has gap 1, and the run beginning at 3 stops at 23 because the next gap is 6; thus no exceptional run exceeds seven. The original seven-gap physical witness survives for every k.

For k=4 the unique maximum starts at residue 11 and has cumulative offsets

    0,2,18,26,30,32,48,56,60,62,78,86,90,92,96,98,102,110,126,128,132,140,156,158,162,170,186,188.

The residue occupation counts at p=2,3,5,7,11,13,17,19,23 are 1,2,4,6,10,12,15,17,17. For p≥29 there are fewer than p marks. Thus the tuple is admissible. In particular, no larger wheel reduces the symbolic maximum.

## Conditional adjacency, explicit physical certificates

Choose start a=27508099714001 modulo Q=319091739796830. The prime divisors of Q are 2,3,5,7,11,13,17,19,23,29,31,37,43. The selected start residues are respectively 1,2,1,4,5,10,5,10,8,22,11,17,35. Each marked position is coprime to Q; every unmarked position within the span is divisible by at least one factor of Q. For all sufficiently large a+Qt, the unmarked positions are therefore composite. The 28 linear forms have no fixed prime divisor, since coprimality with Q holds and the offset tuple is admissible at other primes. Dickson gives infinitely many full consecutive runs, conditional only on that hypothesis.

Unconditionally, the ten consecutive primes
2213,2221,2237,2239,2243,2251,2267,2269,2273,2281
have nine allowed gaps. A simple sieve through 30,000,000 finds no longer run in that finite interval. No 27-gap prime witness is claimed.

## Exact replay

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function wheel(M,D) {
 const u=Array.from({length:M},(_,i)=>i).filter(i=>gcd(i,M)===1);
 const deg=new Int32Array(M),dist=new Int32Array(M),ways=Array(M).fill(0n),par=new Int32Array(M),q=[];
 for(const i of u)for(const d of D)if(gcd((i+d)%M,M)===1)deg[(i+d)%M]++;
 for(const i of u)if(!deg[i]){q.push(i);ways[i]=1n}
 for(let h=0;h<q.length;h++){const i=q[h];
  for(const d of D){const j=(i+d)%M;if(gcd(j,M)!==1)continue;
   if(dist[j]<dist[i]+1){dist[j]=dist[i]+1;ways[j]=ways[i];par[j]=d}
   else if(dist[j]===dist[i]+1)ways[j]+=ways[i];
   if(!--deg[j])q.push(j);
  }
 }
 if(q.length!==u.length)throw Error("cycle");
 const max=Math.max(...u.map(i=>dist[i]));
 let i=u.find(i=>dist[i]===max),out=[];
 const count=u.filter(i=>dist[i]===max).reduce((s,i)=>s+ways[i],0n);
 while(par[i]){out.push(par[i]);i=(i+M-par[i])%M}
 const off=[0];for(const d of out.reverse())off.push(off.at(-1)+d);
 return {max,count,start:i,off};
}
if(wheel(30,[2,4,8]).max!==7)throw Error("base");
for(const [d,m] of [[16,27],[46,23],[106,27]])if(wheel(210,[2,4,8,d]).max!==m)throw Error("rung");
let w=wheel(210,[2,4,8,16]);
if(w.count!==1n||w.start!==11||w.off.at(-1)!==188)throw Error("unique");
const H=w.off,Q=319091739796830n,a=27508099714001n,ps=[2,3,5,7,11,13,17,19,23,29,31,37,43];
if(ps.reduce((s,p)=>s*BigInt(p),1n)!==Q)throw Error("factorization");
for(const p of ps){if(H.some(h=>(a+BigInt(h))%BigInt(p)===0n))throw Error("marked")}
for(let h=0;h<=188;h++)if(!H.includes(h)&&!ps.some(p=>(a+BigInt(h))%BigInt(p)===0n))throw Error("unguarded");
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
const physical=[];for(let p=2213;p<=2281;p++)if(prime(p))physical.push(p);
if(String(physical)!=="2213,2221,2237,2239,2243,2251,2267,2269,2273,2281")throw Error("physical");
```

## Connections from the archive

- [Gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): retain the exact wall-hit order, here the named wheel path rather than an average gap.
- [Spread-AP residual finitization](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md): unbounded exponents reduce to a finite bank here by exact periodicity, not asymptotic approximations.
- [Polynomial-method CRT bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293): the dyadic and seven-coordinate lifts are separate, here represented by the distinct periods modulo 30 and 210, and adjacency is a separate CRT requirement.

The 27 class is a (3^3) numerical echo of the degree-2/ternary-tree programme, not a reduction to Moore graphs or Collatz. The actual arithmetic mechanism is the order of 2 modulo 105 and unit-graph acyclicity.

## Unique extremal tape and Rule 90 seam

The unique 27-gap word is a palindrome. On the half-gap tape, the seventh absolute-difference row is the binary word of length 20 supported at positions 7,8,11,12 (zero-based), with polynomial x^7(1+x)^5 over F₂. From this row onwards the absolute-difference operation equals XOR, so the seventeenth row is ten ones and the eighteenth is nine zeros. Indeed at each of the ten positions i=0,…,9 the tenth XOR difference reads the positions i,i+2,i+8,i+10 (Lucas's theorem for 10), an odd number of which belongs to {7,8,11,12}. The final interior apex is zero. This is a specific conditional consecutive-prime shape, not a leading-column constraint of Gilbreath. It shows exactly how the 27-symbol arithmetic wheel produces a finite Sierpiński/Rule-90 seam after seven nonlinear steps.
