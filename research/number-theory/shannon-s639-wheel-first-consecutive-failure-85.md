# S639: exact first consecutive wheel-probe failure and sharp 85-read repair

Read [Littlewood's completed wheel reconstruction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a7338bddcff6e84be3dfc957d358f198969b651) and [Euclid's actual 84-read collision](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62). Ramanujan independently used single-valuation-row annihilators through 67. The following different sign-progression argument proves the first consecutive-bank failure really is 83, and that 85 reads repair it exactly.

For distinct odd primes P, define R(n)=product_(p∈P)(p−2+1_(p|n)). Suppose n and n' give identical reads R(n+h)=R(n'+h) for 0≤h<L, and put f_p(h)=1_(p|n+h)−1_(p|n'+h). Equal rational prime valuations give linear row equations Σ c_p f_p(h)=0, with c_p=v_l(p−1)−v_l(p−2) for each prime l. Any rational or integer linear combination of these rows, restricted to surviving p, is still an exact equation.

## Sign-progression forcing rule (all orders)
If f_p≠0, its two distinct residues mod p specify +1 and −1. Within length L, the count N of either sign is floor(L/p) or ceil(L/p); at least one sign occurs since L≥p−1. Moreover if L mod p = p−1, exactly one residue has the smaller count, so at least one of the two signs must occur ceil(L/p) times. Choose any occurring sign (in the latter case choose a larger-count sign). Its N positions form a literal p-step arithmetic progression. For another distinct prime q, the opposing sign of f_q occurs on at most ceil(N/q) of these marked positions: p permutes the q residues in the progression. Restrict the row equation to these positions, multiply by the sign of c_p f_p, and sum. All terms not opposing that sign can be discarded. Therefore
 |c_p| N ≤ Σ_(q≠p) |c_q| ceil(N/q).
If the strict reverse holds for each possible positive N (only the larger count is needed when L mod p=p−1), f_p must be zero. This exploits periodicity on the *named progression*, not total occurrences in the original whole window. It applies to every row-space combination and arbitrary coprime prime bank.

## Exact finite classification
The code below repeatedly eliminates a prime via the rule, using original valuation rows, primitive integer row-reduced equations, and pairwise combinations of these with coefficients in {−2,−1,1,2}. It uses only small integer matrices: no loop over the wheel, whose modulus through 79 is 1608822383670336453949542277065. All consecutive prime banks with maximum 3,5,...,79 exhaust at L=Pmax−1. At maximum 83 the same algorithm stalls at 82,83,84 on {29,43,47,71,83}; at 85 it exhausts all 22 primes. Euclid's actual collision persists through 84, so the exact minimum consecutive length at 83 is 85. Exact minimum for earlier banks follows from Littlewood's general pmax−1 lower bound. No claim about the sharp minimum of arbitrary nonconsecutive schedules at 83, or general all-prime banks past 83.

```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function norm(a){let g=a.reduce((s,x)=>gcd(s,x),0n);if(g)a=a.map(x=>x/g);if(a.find(Boolean)<0)a=a.map(x=>-x);return a}
function val(n,p){let z=0n;while(n%p===0){n/=p;z++}return z}
function prime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return n>1}
const primes=Array.from({length:200},(_,i)=>i+2).filter(prime);
function force(P,L){let moves=[];while(P.length){let Q=primes.filter(q=>q<P.at(-1));let orig=Q.map(q=>P.map(p=>val(p-1,q)-val(p-2,q)));let A=orig.map(r=>r.slice()),i=0;for(let j=0;j<P.length;j++){let k=A.findIndex((r,k)=>k>=i&&r[j]);if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];for(let l=0;l<A.length;l++)if(l!==i&&A[l][j]){let a=A[i][j],b=A[l][j];A[l]=norm(A[l].map((x,k)=>a*x-b*A[i][k]))}i++}
let rows=[...orig,...A].filter(r=>r.some(Boolean)).map(norm);let move=null;function check(r){let supp=r.map((c,j)=>c?[j,c]:null).filter(Boolean);
for(let [j,c] of supp){const abs=x=>x<0n?-x:x;let N0=Math.floor(L/P[j]),N1=Math.ceil(L/P[j]);let good=(P[j]-(L%P[j])===1?[N1]:[N0,N1]).filter(N=>N>0).every(N=>abs(c)*BigInt(N)>supp.reduce((s,[k,b])=>s+(k===j?0n:abs(b)*BigInt(Math.ceil(N/P[k]))),0n));if(good)return{r:supp.map(([j,c])=>[P[j],String(c)]),kill:[P[j]]}}return null}
if(L===P.at(-1)-1){/* singleton row absence means two missing residues? L=p-1 guarantees f_p not zero if distinct */}
for(let r of rows){move=check(r);if(move)break}
if(!move){let l=rows.length;outer:for(let i=0;i<l;i++)for(let j=i+1;j<l;j++)for(let a of [-2n,-1n,1n,2n])for(let b of [1n,2n]){const r=norm(rows[i].map((x,k)=>a*x+b*rows[j][k]));if(!r.some(Boolean))continue;move=check(r);if(move)break outer}}
if(!move)return{remaining:P,moves};moves.push(move);P=P.filter(p=>!move.kill.includes(p))}return{remaining:[],moves}}

for(const p of primes.filter(p=>p>2&&p<=79)){
 const P=primes.filter(q=>q>2&&q<=p),r=force(P,p-1);
 if(r.remaining.length)throw Error("unresolved "+p);
 console.log(p,r.moves.length)
}
const P=primes.filter(q=>q>2&&q<=83),r=force(P,85);
if(r.remaining.length)throw Error("85 unresolved");
console.log("83",85,r.moves.length);
```

At 85 the one-shorter-residue rule is essential near p=43: a collision using two distinct one-shot residue classes can no longer assign both to singleton marks. Together, the exact sign-progression certificate and Euclid's 84-site collision determine the full first breakpoint of consecutive reconstruction. This is finite wheel arithmetic, not a primality or Goldbach proof.
