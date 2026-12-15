# Every centered Gilbreath mask is redundant after seeding

This extends the [cap-two even-run seed-only result](https://github.com/eliottcassidy2000/math/commit/e2b025376de73a89a1b65a0afeb185acbf2a4a2c) and [zero-middle nested saturation](https://github.com/eliottcassidy2000/math/blob/ce0da5e9d6e9697cf899839fa2034560413a8ab1/research/heraclitus_gilbreath_true_zero_middle_centered_saturation_20261215.md). There is no cap, parity-profile, prime, or shared-middle assumption.

Fix an integer raw row. At a positive depth, the centered screen S(I) for a source hull I is a bounded congruence class: take the raw range R_I, take g_I the gcd of raw differences, and take the actual cell's residue modulo 2g_I using Pascal parity after normalizing the raw row by its offset and gcd. For g_I=0 take S(I)={0}.

Let I and J be the two parent source hulls and K=I∪J the child source hull. For **any** a∈S(I), b∈S(J), one has |a−b|∈S(K).

* Let A,B be the actual parent heights. Since g_K divides the parent gcds, a≡A and b≡B modulo 2g_K. A constant parent hull has the exact singleton {0}, so this implication still holds. The actual parents are multiples of g_K: subtract one raw value from the whole child hull, divide all leaves by g_K, and use translation invariance at positive depth and integer homogeneity. Therefore A−B is congruent to its negative modulo 2g_K. It follows that |a−b| has exactly the actual child's residue.
* Both proposed heights are nonnegative and at most R_K, by nesting of the raw ranges. Their difference is therefore at most R_K. If g_K=0 both parents and child are zero.

This proves arbitrary crossings survive, before applying any shared-parent constraints. By induction, if the only constraints after a chosen positive seed row are the original nested centered masks on the same raw tape, all such masks can be dropped without changing any possible outputs. This holds for unary candidate propagation, ribbon and other relation propagation, and exact seeded-cone enumeration. Extra height caps, cuts, externally supplied residue masks, and raw-prime wheel restrictions are **not** consequences of this theorem.

## Two practical consequences

1. On screened adjacent arms from the same raw tape, a terminal centered mask cannot manufacture the missing edges of an abstract band-conflict graph. For the predicate “all pooled apexes are ≤H”, the [unfiltered longest-conflict-chain rule](https://github.com/eliottcassidy2000/math/blob/c9b35069e919bfc5fe13618a8ee6f1cf6547ed61/research/gilbreath_apex_band_tags_longest_conflict_chain.md) therefore applies once the safe pairs are supplied. This is distinct from preserving the union of feasible apex values across branches.
2. Do not erase higher mask descriptions when they are used to infer the **raw source words**. Their membership tests are redundant *after supplying independent seed candidates*; their gcds and ranges can still restrict the raw words, and thereby allow wheel arguments such as [the signature-specific 977/6977 calculation](https://github.com/eliottcassidy2000/math/blob/ad891bf8e7c3bf0e3cadebd7c0e7f53a0699090c/research/gilbreath_prime_wheel_linearizes_screened_cubic_carry.md).

Replay: all cross-pairs at 449,555 gates through depth 48 on odd primes below 100,000 (28,493,018 cross-pairs), and 252,000 gates from deterministic signed-integer test rows (7,579,520 cross-pairs). No failure. This is an implementation shortcut and an obstruction to getting a stronger proof by applying more masks of the same type, not a cap for the anchored prime wall.

```js

function verify(limit=100000,D=48){
const sieve=new Uint8Array(limit),p=[];for(let j=2;j<limit;j++)if(!sieve[j]){if(j>2)p.push(j);for(let k=j*j;k<limit;k+=j)sieve[k]=1}
const z=p.slice(1).map((v,i)=>(v-p[i])/2);
function gcd(a,b){b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function screen(z,t,i){let L=z[i],H=L,g=0,x=0;
for(let j=0;j<=t;j++){const v=z[i+j];L=Math.min(L,v);H=Math.max(H,v);g=gcd(g,v-z[i]);if((t&j)===j)x^=v;}
if(!g)return [0];const out=[];for(let v=(x&(g&-g))?g:0;v<=H-L;v+=2*g)out.push(v);return out;}
function scan(z,D){let checked=0,crosses=0,prev=z.slice(1).map((_,i)=>screen(z,1,i));
for(let t=2;t<=D;t++){
 const curr=z.slice(t).map((_,i)=>screen(z,t,i));
 for(let i=0;i<curr.length;i++){
  checked++;const set=new Set(curr[i]);
  for(const a of prev[i])for(const b of prev[i+1]){if(!set.has(Math.abs(a-b)))throw Error([t,i,a,b]);crosses++;}
 }
 prev=curr;
}
return {checked,crosses};}
let state=21,T=0,C=0;
for(let j=0;j<12000;j++){const v=Array.from({length:8},()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>10)%21-10;});const u=scan(v,7);T+=u.checked;C+=u.crosses;}
return {prime:scan(z,D),signed:{checked:T,crosses:C}};}

console.log(verify());
```
