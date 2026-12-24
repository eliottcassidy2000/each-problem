# Renewable 23-digit block: collision-energy carry ledger raises the phase dimension to .85554

Dec 24 2026. Extend [Lagrange's renewable phase block](https://github.com/eliottcassidy2000/math/blob/7e57742c6bcc912d7885403466c24c551e4da6ce/research/lagrange-plasma-renewable-phase-block.md) with a scalable carry ledger. His r=8 block achieves lower dimension .84424. Keeping a reachable slope (not generic outside the phase set), we certify r=23 with at least 589,556,101,168,431,112 distinct children per rung; dimension ≥0.855542126337, still below log_8 6. No assumption that duplicate witnesses stay split.

## Support versus pair-energy

Let t=8/9, D_k={−1,0,1,−2k−1,−2k,−2k+1}; S_r(k) is all word sums Σ d_i t^i mod8^r, N_r=|S_r|, E_r=#ordered pairs of r-letter words with equal residue. This is exactly the signed-tail minus k times binary deposit support, dropping the irrelevant constant. For k≡±1 mod8, the six first digits have five distinct residues, with precisely one duplicated class of size two. Decompose by first digit: four classes are distinct translations of tS_(r−1); the duplicated one is the union of two such translates. Put I_r equal to their intersection cardinality, C_r equal to number of ordered suffix pairs in that intersection for one fixed ordering of the two distinct first symbols. Then **exactly**
    N_r=6N_(r−1)−I_r,      E_r=6E_(r−1)+2C_r,      I_r≤C_r.
The suffix classes are evaluated at modulus8^(r−1); multiplying by t gives a bijection onto the corresponding class mod8^r. Thus starting from a verified N_s, E_s at lower depth s,
    N_r≥6^(r−s)N_s−(E_r−6^(r−s)E_s)/2.
This subtracts only the *new* pair-collision mass, rather than losing a Cauchy factor from all earlier collisions on each successive block. If a fixed reachable infinite slope had E_r/6^r bounded, an exact seed N_s/6^s exceeding half the remaining normalized energy increase would certify positive asymptotic support fraction. Our finite pin does not prove such an infinite reachable slope.

## Carry count avoids enumerating 6^23 words

Let δ_i be the difference of two chosen letters (36 ordered pairs per position). Store the actual carry b_0=0, b_(i+1)=(9 b_i+δ_i)/8, keep only integral updates. Then b_r=9^(r−1)Σδ_i t^i/8^r, so the words coincide mod8^r iff every b_i is integral (necessity because later terms have sufficient valuation). Count each transition by its number of ordered pairs giving δ. Reflection b→−b, δ→−δ permits storing the combined mass of ±b at |b| and branching only from the positive representative: all absolute successor counts are identical by symmetry. Sum terminal weights to get E_r exactly, not sampled. The carry set grows with depth; this is not a finite-state automaton at infinite depth.

Pin the literal prefix c=(7,5,5,7,7,5,5,5) and z=(1,0,1,0,1,0,1,−1) as in Lagrange, then extend by c=5,z=1 repeatedly up to r=23. Compute k=(Σ z_i t^i)/(Σ c_i t^i) mod8^23 exactly, giving k=526488472859630058127. Its mod8^10 residue is 2308751, the eight-digit slope. At this latter residue the ten-digit support is **45,226,058**, E_10=91,207,744. To count N10 use the five low residue classes separately, discarding the known low digit before indexing a reusable 2^27-bit presence array. The two duplicate-class contributions are naturally merged. The class totals in residues 0,1,2,3,7 are 7,540,176; 15,065,354; 7,540,176; 7,540,176; 7,540,176. At depth23 the carry ledger has 1,130,748 absolute carry states, E23=1,193,491,644,112,535,536. The telescoped lower count is 589556101168431112 ≈.74656·6^23. Because the pin is a literal reachable prefix, Lagrange's renewable-block lemma now gives dimension at least log_(8^23) of this lower count, .8555421263370955. Constant-tail 1/3 and raw phase-set upper log_8(6) unaffected.

Exact replay:
```js
function pow(a,b,m){let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n}return x}
function support10(k){const r=10,M=1n<<30n,m=Number(M),mask=m-1;
 let t=8n*pow(9n,M/2n-1n,M)%M,p=Array.from({length:r},(_,i)=>Number(pow(t,BigInt(i),M)));
 let U=[0],V=[0];for(let j=1;j<r;j++){let b=p[j];U=U.flatMap(a=>[a,(a+2*b)&mask]);V=V.flatMap(a=>[(a-b)&mask,a,(a+b)&mask])}
 let pairs=Array.from({length:8},()=>[]);for(let u of [0,2])for(let v of [-1,0,1]){let x=(v-Math.imul(k,u))&mask;pairs[x&7].push(x)}
 let bits=new Uint32Array(m>>>8),count=0;
 for(let j=0;j<8;j++){if(!pairs[j].length)continue;bits.fill(0);let n=0;
 for(let b of pairs[j])for(let a of U){let d=Math.imul(k,a)&mask;for(let v of V){let x=((v-d+b)&mask)>>>3,jj=x>>>5,bb=1<<(x&31);if(!(bits[jj]&bb)){bits[jj]|=bb;n++}}}count+=n;}return BigInt(count);}
const r=23,M=8n**23n,t=8n*pow(9n,M/2n-1n,M)%M;
let c=[7,5,5,7,7,5,5,5,...Array(r-8).fill(5)],z=[1,0,1,0,1,0,1,-1,...Array(r-8).fill(1)];
let S=0n,Z=0n,b=1n;for(let i=0;i<r;i++){S=(S+BigInt(c[i])*b)%M;Z=(Z+BigInt(z[i])*b)%M;b=b*t%M}
let k=((Z+M)%M)*pow(S,M/2n-1n,M)%M;
if(k!==526488472859630058127n||k%8n**10n!==2308751n)throw Error("pin");
let D=[-1n,0n,1n,-2n*k-1n,-2n*k,-2n*k+1n],diff=new Map();
for(let a of D)for(let b of D)diff.set(a-b,(diff.get(a-b)||0n)+1n);
let X=new Map([[0n,1n]]),E10=0n;for(let i=1;i<=r;i++){let T=new Map();for(let [x,w]of X)for(let [d,v]of diff){let y=9n*x+d;if(y&7n)continue;y/=8n;if(y<0)y=-y;T.set(y,(T.get(y)||0n)+w*v)}X=T;if(i===10)for(let v of X.values())E10+=v}
let E23=0n;for(let v of X.values())E23+=v;
let N10=support10(2308751),L=6n**13n*N10-(E23-6n**13n*E10)/2n;
if(X.size!==1130748||N10!==45226058n||E10!==91207744n||E23!==1193491644112535536n||L!==589556101168431112n)throw Error("ledger");
```

Archive bridges: [binary carry-interface roster](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/collatz_carry_interfaces_20261004.md) preserves native guard rather than algebraically cancelled endpoints; [Principia two-mark first collision at 2489](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/principia-carry-two-digit-marks-first-collision-2489.md) retains signed carry to distinguish modular/integer equality; [S287 physical reset with two compactifications](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/session287_padic_cores_20261112/reset/PROOF.md) distinguishes a reachable finite pin from abstract completed arithmetic. Lagrange's renewable lemma is the direct peer transfer. The new ledger avoids tracking every duplicate witness and gives a rigorous lower pressure upgrade, but not the exact limiting dimension, nor a single positive integer shift with infinite survival.