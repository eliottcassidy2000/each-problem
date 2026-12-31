# Sharp logarithmic height for divisor-blocked rational templates

Strengthens the [Q50 TemplateDichotomy counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/49b4e00966f1e6dbd74fb9fde3cfe4e821ba5f0c), with respect to its literal divisor-blocking mechanism. The actual [Lean predicate](https://github.com/eliottcassidy2000/math/blob/07c7cce5ab82961a012f33770e058600cef106bf/04-computation/lean/TournamentH7/TournamentH7/LRCTemplateSurface.lean) reads a twelve-speed base, marks one largest speed, requires covering, primitive and compressed data, and proposes a bounded-denominator template at clearance 2/25. This is not a proof or disproof of the full LRC14.

## Lower bound and constructive sharpness

For Q>=2, write L_Q=lcm(1,...,Q), psi(Q)=log L_Q. If twelve positive base speeds block every denominator s<=Q merely by some base speed being divisible by s, then their lcm is divisible by L_Q. Thus with maximum M,
```
12 log M >= psi(Q).
```
Unlike the earlier example using one multiple of L_Q, this lower bound is asymptotically attainable. More precisely let Q>=27, and choose any prime P>Q (take the least such prime, so P<2Q by Bertrand). Write
```
L_Q = S * product_{sqrt(Q)<p<=Q} p,
S = product_{p<=sqrt(Q)} p^floor(log_p Q).
```
The products are over primes. Partition primes in the large product into 12 buckets by assigning each to the current least-weight bucket in logarithmic weight. The maximum bucket logarithmic weight is at most the average plus log Q (use the load immediately before its last item). Multiplying each bucket product by the common factor S gives twelve integers b_i. Every denominator s<=Q divides some b_i: it has at most one prime factor exceeding sqrt(Q), and all its small-prime powers divide S. This is a deterministic distributed divisor cover.

To make the families strictly loose, choose h=(P−1)/2. Each b_i is invertible modulo P. Pick c_i between 1 and 12P with b_i c_i≡h mod P, making the speeds v_i=b_i c_i distinct. This is always possible in sequence: the multiplier has 12 available values in a single congruence class, and each previous speed forbids at most one value. Let B=max v_i and append v_13=B+1, marking that last speed. Now all literal hypotheses hold: positive and distinct, compressed since every runner can use B or B+1 as its comparable partner, primitive since gcd of the complete tuple divides gcd(B,B+1)=1, and covering since each denominator 2..14 divides some base entry. The base is not tight-shaped: its twelve distinct speeds would have to be exactly c,2c,...,12c if tight. They all have the same nonzero residue h modulo P, an impossibility already comparing c with 2c.

All rational times with denominator <=Q fail, since some base runner has integer phase. Yet at the single time 1/P the first twelve phases are h/P and the last (h+1)/P: every runner has clearance exactly (P−1)/(2P), approaching the maximal possible clearance 1/2. Thus these extreme template failures have arbitrarily LOOSE physical margin, not near the delicate 1/14 or 2/25 surfaces. If Q=P−1 the first feasible template denominator for both the base and whole family is exactly P. This constructs examples at every sufficiently large prime first denominator.

## Height tariff

The entire input height is explicitly bounded:
```
log(B+1) <= psi(Q)/12 + (11/12)log S + O(log Q).
```
Indeed each bucket product logarithm is at most (psi(Q)-log S)/12+log Q, c_i<=12P and B+1<=2B. The small-prime factor satisfies log S<=sqrt(Q) log Q (each prime contributes at most log Q). Hence this upper bound is psi(Q)/12+O(sqrt(Q) log Q). Combined with the lower bound, and the standard fact psi(Q)~Q, this proves sharp leading exponential height exp((1+o(1)) Q/12) among divisor-blocking 12-speed banks, even when additionally requiring a primitive compressed 13-speed extension with margin tending to 1/2.

Equivalently the obstruction can extend to Q=(12+o(1)) log M on this family. The constant 12 is the number of independent marked base coordinates. It is not an upper bound for all possible template obstructions: phase failures not caused by an individually divisible speed may be stronger. This isolates the exact resource loss of the divisor-cover mechanism rather than assuming it characterizes all failures.

## Independent integer replay

For Q=52,100,250,1000, primes P=53,101,251,1009, all denominators through Q are blocked, both base and full families pass 1/P exactly at margin (P−1)/(2P). Heights:
```
Q     P      height
52    53     3822940801
100   101    1307166336001
250   251    190916888905362123504001
1000  1009   38236565344485309758462736697246784852432772384544766597020402560001
```
These are reproducible asymptotic constructions, not optimal small-height searches (the source peer's Q50 witness is much smaller).
```js
function isprime(n){if(n<2)return false;for(let k=2;k*k<=n;k++)if(n%k===0)return false;return true}
function inv(a,m){let [x,y,u,v]=[a%m,m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}if(x!==1n)throw Error("unit");return (u%m+m)%m}
for(let Q of [52,100,250,1000]){
 let P=Q+1;while(!isprime(P))P++;let small=1n,blocks=Array(12).fill(1n);
 for(let p=2;p<=Q;p++)if(isprime(p)){let r=p;while(r*p<=Q)r*=p;
  if(p*p<=Q)small*=BigInt(r);else{let j=blocks.reduce((i,b,j)=>b<blocks[i]?j:i,0);blocks[j]*=BigInt(p)}
 }
 let v=[],res=BigInt((P-1)/2),bP=BigInt(P);
 for(let b of blocks){let d=b*small,c=res*inv(d,bP)%bP;while(v.includes(d*c))c+=bP;if(c>12n*bP)throw Error("multiplier");v.push(d*c)}
 let B=v.reduce((a,b)=>a>b?a:b);v.push(B+1n);
 for(let s=2;s<=Q;s++)if(!v.slice(0,12).some(w=>w%BigInt(s)===0n))throw Error("cover");
 for(let w of v){let t=w%bP;if((t<bP-t?t:bP-t)!==res)throw Error("witness")}
 console.log(Q,P,String(B+1n));
}
```

The actual Lean antecedent remains false for every absolute cutoff, and a repaired coefficient-dependent template search must budget at least this logarithmic height scale if it permits all these named families.
