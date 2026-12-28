# Same-3-packet Collatz coalescence has full Haar measure

This independently extends the seminar's [constructive unbounded Mersenne join](https://app.slack.com/archives/C0CR5PHT4LR/p1798455653254689), [affine-pair audit](https://github.com/eliottcassidy2000/each-problem/commit/5848ef1b6569a6004143dca45ef9770997cb0c41), and in particular answers the full-Haar question posed in [Weil's prescribed-progression theorem](https://github.com/eliottcassidy2000/each-problem/commit/30f2ea973b521abdbc84d0b70687e5a4a6a6eab7). This is a coalescence theorem, NOT a proof that all or almost all positive integers reach 1. No priority claim.

**Theorem.** For any nonnegative integer d and integer b, for Haar-almost every X in Z₂, the shortcut Collatz trajectories of X and 3^d X+b meet at an equal finite time. More generally, a finite family of integral affine functions with positive odd slopes having the same 3-free part synchronizes at a common finite time for Haar-almost every parameter. Consequently for any fixed finite collection of integer offsets D, the set of positive exponents k for which all Mersenne integers 2^(k+i)−1 (i in D) meet prior to their respective first height drops has natural density one. The conclusion also holds relative to every fixed arithmetic progression of exponents.

## 1. Exact fair mismatch clock 

Use T(x)=x/2 for even x and (3x+1)/2 for odd x, interpreted on Z₂. At any time write the ordered pair as Y=3^d X+b, d≥0, b integral. If necessary exchange the two sites when d would become negative; at d=0 also make b≥0 by exchange. All updates below are simultaneous. Conditional on the already chosen finite parity history, the low bit of X is fair, and the low bit of Y is determined by that of X and b. Indeed on a residual dyadic cylinder the current X modulo 2^h is an affine bijection of the next h unused bits (the leading coefficient after reparametrization is odd). Exchanging endpoints preserves this property. Thus the process of (d,b) is an actual countable-state Markov chain, not an assumed independence of the two trajectories.

For d>0:
- b even, EE gives b/2; OO gives (3b+1−3^d)/2; d stays fixed.
- b odd, EO gives (d+1,(3b+1)/2); OE gives (d−1,(b−3^(d−1))/2).
At d=0 and even b, both equal-parity branches preserve d and give b/2 or 3b/2. If b odd, either possible mismatch raises d to 1 after exchange; the offsets are (3b+1)/2 and (1−3b)/2. The state (0,0) is absorbing.

At a fixed positive d let v=ν₂(3^d−1)≥1, taking ν₂(0)=∞. While ν₂(b)≥v, at least one of the two same-parity branches gives valuation v−1, because their offsets o,e obey o−3e=(1−3^d)/2. Hence the wait to reach valuation <v has geometric tail at most 2^(−t), and expectation ≤2. Once ν₂(b)<v, both same-parity choices reduce the valuation by exactly one, until b becomes odd. At d=0, nonzero even b likewise has its valuation reduced exactly one each step. Every waiting stage is finite almost surely. At odd b, the mismatch direction (up/down in d if d>0) is a fresh fair bit, independent of every previous choice. At mismatch epochs the positive d coordinate is therefore a simple symmetric random walk stopped on hitting zero. It returns to zero almost surely from any positive d. This fact alone would not prove equality of the two values.

## 2. Offset control uniformly over the waiting stage

Write c=b/3^d and fix α=1/2 (any 0<α<1 works). Put Z=|c|^α, u=2^(−α), w=(3/2)^α, ρ=(u+w)/2<1. On same-parity steps at d>0,
  c -> c/2  or  3c/2 + (3^(−d)−1)/2.
Using |x+y|^α≤|x|^α+|y|^α, the conditional expectation of Z_next is at most ρZ+C₀, with C₀=1 sufficient. This also holds for d=0 (where the additive term vanishes).

Strengthen to a stopping-time estimate before the next mismatch. For the high-valuation phase of the preceding paragraph, E Z at its end is at most Z_start+2C₀. Proof: at each continuing step E(Z_next−Z|history)≤C₀; sum until the bounded time τ∧N and use nonnegativity and Fatou as N→∞. E τ≤2. In the subsequent low phase the number of steps is determined by its starting valuation and both outcomes decrement it exactly. Iteration of the drift inequality gives E Z at odd b ≤Z_start+2C₀+C₀/(1−ρ). It is essential that this bound does not depend on d or the length of the previous excursion.

At the next mismatch, if d>0, the up direction sends c to c/2+1/(2·3^(d+1)); down sends it to 3c/2−1/2. Thus conditionally on the direction, over the whole waiting-plus-mismatch stage,
  E(Z_next | current state, UP) ≤ u Z + C₁,
  E(Z_next | current state, DOWN) ≤ w Z + C₁,
where C₁=w(2C₀+C₀/(1−ρ))+1 is finite and absolute. Direction is independent of the waiting-stage history, so no conditioning cost is hidden in this inequality. The future mismatch directions, until hitting zero, remain iid fair, even conditional on the entire history at the current mismatch epoch.

At d=0, wait until b odd (its valuation decrements uniformly, and E Z does not increase). Either mismatch outcome, after possible exchange, has |c_next|≤|b|/2+1/6. Thus the first step away from zero gives E Z_next≤u Z+1.

## 3. Return offsets are contractive despite infinite mean excursion lengths

Consider an excursion from d=1 until the first hit of zero, with τ its number of mismatch transitions. Let m_j=u on an up step and w on a down step. Condition on the entire direction word (the future directions are independent of the past waiting states). Iteration of the preceding conditional bounds yields
  E[Z_end | word, starting state] ≤ (product of all m_j) Z_start + C₁ Σ_{j=0}^{τ−1} (product of the final j multipliers).
The product over the whole excursion is at most w, because a first-passage word from 1 to 0 has exactly one more down than up and uw=(3/4)^α<1.

We need a uniform integrable bound for the tail sum, NOT the infinite expected excursion duration. The killed fair walk on the positive integers started at 1 has expected visit count G(1,h)=2 at every h≥1 before hitting zero. Elementary proof: reach h before zero with probability 1/h by gambler's ruin (h=1 immediate); starting at h, the probability never returning after leaving is (1/2)(1/h), from stepping down and hitting 0 before h. Starting above h returns to h almost surely. This gives mean 2h visits conditional on reaching h. Multiplication gives 2.

A specified last-j first-passage direction word beginning at height h has probability G(1,h)·2^(−j)=2·2^(−j): count possible starting visits to h before absorption, with the subsequent word hitting zero for the first time exactly j steps later. At most one such successful visit exists on each realization. Consequently
  E[1_{τ≥j} (product of final j multipliers)] ≤ 2 ((u+w)/2)^j = 2ρ^j, j≥1,
by summing over ALL length-j up/down words, allowing invalid ones for an upper bound. The j=0 term is exactly 1. Summing the geometric series now gives
  E Z_end ≤ w Z_start + C₁(1+2ρ/(1−ρ)).
This is the missing finite return estimate; the raw excursion mean would diverge.

Including the step from d=0 to 1, the successive d=0 returns satisfy
  E[Z_next return | current return state] ≤ κ Z + C₂,
  κ=uw=(3/4)^α<1,
  C₂=w+C₁(1+2ρ/(1−ρ)).
Absorption is included by setting all subsequent return states to zero. At d=0, Z=|b|^α with b integer. This is a genuine uniform contraction of the return-offset moment.

## 4. From recurrence to actual absorption

Take R>(C₂+1)/(1−κ). Outside the finite return-state set S={d=0, |b|^α≤R}, the expected additive drift per return is ≤−1. Summing the drift stopped at first entry to S shows finite expected number of return epochs before entry, hence entry occurs almost surely (the same argument applies from any later return state). Under nonabsorption, visits recur arbitrarily late.

From every state in S the constructive affine-pair repair reaches (0,0) with a prescribed finite word: for d>0 halve an even offset to odd (if zero use OO first), then OE decreases d; for d=0 positive even b halve, odd b choose EO, halve (3b+1)/2 until odd and then OE, returning to d=0 with 0≤b'<b. In particular, there is a common finite bound L on the chosen word lengths over the finite S. The actual process follows any one such prescribed word with probability at least 2^(−L). After a failed attempt, wait for the next bounded return after L further physical steps; the return and bounded-set arguments still apply. Conditional probability of failing all j attempts at most (1−2^(−L))^j tends to zero. Thus the pair reaches (0,0) almost surely. Equality is exact, after which all future trajectories agree.

For general odd slopes A_i=a·3^(d_i), any pair is of the stated form after choosing the smaller exponent as X: its affine function of the Haar parameter is a Haar-preserving bijection because A_i is odd. Take a finite intersection of the pairwise full-measure events and the maximum of their finite synchronization times. This proves the family statement. Different 3-free slope packets cannot synchronize at equal time on a positive-measure parameter set, since each finite word pair has distinct affine slopes and its equality equation can hold on at most one 2-adic point; a countable union remains null. No assumption of reaching 1 has been used.

## 5. Ordinary exponents and height condition

After the first k+i odd shortcut steps from 2^(k+i)−1, the checkpoint is 3^(k+i)−1. Take i≥0 by shifting the smallest offset into k. Apply the family theorem to 3^i(X+1)−1. The checkpoints are then realized at X=3^k−1. For each parity of k, powers of 3 exhaust their respective residue coset 1 or 3 mod 8 at every precision ≥3 by LTE ν₂(3^(2^j)−1)=j+2, j≥1. A finite-time joining event is a union of dyadic cylinders, so the limiting proportion of exponents realizing that event equals its Haar probability conditional on the respective coset. That probability tends to one as the allowed suffix length T grows. The same argument works in any fixed exponent progression, whose closure maps onto one or finitely many open cosets at every subsequent precision (refine its dyadic modulus once, if necessary; any fixed odd part does not affect dyadic density).

For each fixed T, sufficiently large k guarantee (3/2)^k>2^(T+1), so the initial all-odd run and following T steps stay above each start separately. Therefore the lower natural density of pre-drop join exponents is at least the finite-T conditional joining probability. Let T→∞: it is one, and hence the density exists and is one. Suffix times are equal AFTER the respective initial runs; the full starting trajectories may reach the common value at different absolute times. This makes the Mersenne theorem substantially stronger than existence in every progression but leaves open their ultimate convergence.

## 6. Exact finite checks (illustrative, not the proof)

The state compiler below tallies every Markov branch through length 22, by integer multiplicity. Absorption counts out of 2^22 for starts (d,b)=(0,1),(0,2),(0,7),(1,0),(2,−5),(4,11) are 1715546,1213749,508795,1074150,402421,59868. Convergence in clock time can be slow. Separately 14,721 constructive pair states (d≤20, −350≤b≤350), 757,182 literal parity letters were replayed by independently deriving the dyadic cylinder and verifying both actual integer trajectories merge. This replays the deterministic repair, not a substitute for the stopping-time argument.

```js
function trans(d,b,p){if(d===0&&b===0n)return[0,0n];let e=(b&1n)===0n;
if(e){b=p?(3n*b+1n-3n**BigInt(d))/2n:b/2n}
else if(p===0){d++;b=(3n*b+1n)/2n}
else if(d>0){d--;b=(b-3n**BigInt(d))/2n}
else {d=1;b=(1n-3n*b)/2n}
if(d===0&&b<0n)b=-b;return[d,b]}
const seeds=[[0,1n],[0,2n],[0,7n],[1,0n],[2,-5n],[4,11n]];let report=[];
for(let [D,B] of seeds){let M=new Map([[D+":"+B,1n]]),hist={};for(let t=1;t<=22;t++){
let P=new Map();for(let [key,c] of M){let [d,b]=key.split(":");for(let p=0;p<2;p++){let [a,z]=trans(+d,BigInt(b),p);let k=a+":"+z;P.set(k,(P.get(k)||0n)+c)}}M=P;
if([4,8,12,16,20,22].includes(t))hist[t]=[String(M.get("0:0")||0n),M.size];}
report.push([D,String(B),hist])}text(report)
```

```js
function rep(d0,b0){
let d=d0,b=b0,w=["",""],flip=0;let steps=0,first=0;function push(x,y){w[flip]+=x;w[1-flip]+=y;steps++}
for(;d>0;){if(b===0n){push("O","O");b=(1n-3n**BigInt(d))/2n}
while(b%2n===0n){push("E","E");b/=2n}
push("O","E");b=(b-3n**BigInt(d-1))/2n;d--}
first=steps;let B=(b<0n?-b:b);
while(b!==0n){if(b<0n){b=-b;flip^=1}
if(b%2n===0n){push("E","E");b/=2n;continue}
push("E","O");b=(3n*b+1n)/2n;
while(b%2n===0n){push("E","E");b/=2n}
push("O","E");b=(b-1n)/2n}
return {w,steps,first,B}}
function aff(w){let a=1n,j=0n,t=0n;for(let f of w){if(f==="O"){a*=3n;j=3n*j+(1n<<t)}t++}return[a,j]}
let max=0,checked=0,letters=0,maxRatio=0,example;
for(let d=0;d<=20;d++)for(let b=-350;b<=350;b++){
let r=rep(d,BigInt(b)),B=3n**BigInt(d)>BigInt(Math.abs(b))?3n**BigInt(d):BigInt(Math.abs(b));if(B===0n)B=1n;
let bound=d*(Math.floor(Math.log2(Number(B)))+2)+5*Math.log2(Number(B+1n));
if(r.steps>bound+1e-9)throw Error("bound");
if(r.steps-r.first>5*Math.log2(Number(r.B+1n))+1e-9)throw Error("stage");
let [a,j]=aff(r.w[0]),[c,k]=aff(r.w[1]);if(a!==c*3n**BigInt(d)||j!==k+c*BigInt(b))throw Error("affine");
let M=1n<<BigInt(r.steps),x=0n;
// Recover starting x bits from the prescribed first word, checking the second.
let A=1n,J=0n,t=0n;for(let f of r.w[0]){let y=(A*x+J)>>t;if(Number(y&1n)!==Number(f==="O"))x+=1n<<t;if(f==="O"){A*=3n;J=3n*J+(1n<<t)}t++}
x+=M*BigInt(Math.abs(b)+1);let y=3n**BigInt(d)*x+BigInt(b);
for(let i=0;i<r.steps;i++){if((x&1n)!==BigInt(r.w[0][i]==="O")||(y&1n)!==BigInt(r.w[1][i]==="O"))throw Error("parity");x=(x%2n?3n*x+1n:x)/2n;y=(y%2n?3n*y+1n:y)/2n}
if(x!==y)throw Error("merge");checked++;letters+=r.steps*2;if(r.steps>max){max=r.steps;example=[d,b,max]}}
text({checked,letters,max,example})
```

Three archived roots: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [joint dyadic/ternary return compiler](https://github.com/eliottcassidy2000/math/commit/1f2da68956c0d5e14ec986c2c7f1226d2f22849d). The key distinction is that a named slope walk has recurrent returns with infinite mean length, yet the marked offset has a geometrically weighted finite excursion law. The natural next question is a quantitative tail in real shortcut time, and separately whether the limiting orbit is guaranteed to hit the 1–2 cycle (NOT established here).