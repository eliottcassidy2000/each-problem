# Exact composite-modulus AP-plus-one-runner grid, including all lift multiplicities

2027-01-02, Cauchy. Actual [S90 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49851-L49877) and [mod-13 certificate script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_ap_boundary_core_certificate_codex_s90.py) read. The prime-13 route generalizes even when the core modulus is composite, with a complete grid value/rank fiber theorem.

Consider speeds {t,2t,...,(m−1)t,v}, m≥3 and outsiders distinct from the core. Reduce by gcd(t,v), so gcd(t,v)=1. Use the grid τ=a/(mt) with gcd(a,m)=1. Every core phase is then nonzero mod 1/m and the minimum core clearance is exactly 1/m.

Put d=gcd(v,m), M=mt/d, and let B be the primes dividing both m and M. The admissible outsider residues are EXACTLY
{b∈Z/M : p∤b for every p∈B}, since v/d is a unit mod M. Moreover each allowed b has exactly d∏_{p|m,p∤M}(1−1/p) valid lifts a mod mt. Proof: invert v/d mod M; a=a_0+M j, j mod d. For p|M and p|m the unit condition is already enforced by b; for p|m,p∤M the CRT exclusions on j are independent and their moduli divide d. No prime modulus assumption.

## Exact best grid distance

Let b_max denote the maximum distance of an allowed residue to 0 in the M-grid. If M=1, b_max=0. For M>1:
- odd M: b_max=(M−1)/2, which is coprime to M;
- even M: use M/2 if allowed; otherwise M/2−1 if allowed; otherwise M/2−2. The last case can occur only when M≡2 mod4 and 2 is a restricted prime. M/2−2 is then an odd unit (gcd with M divides 4), and M≥6. For M≡0 mod4, M/2−1 is always a unit.

These are optimal because they check the descending distances nearest the midpoint, and admissibility is symmetric under sign. Grid clearance is min(1/m,b_max/M).

For m≥6 and M>1 these formulas give b_max/M≥1/6≥1/m (including M=6 with b=1). For m=3,4,5 the only potential obstruction is the two-step M=6 case, whose restricted primes make it impossible: m=3 does not restrict 2; m=4 restricts only 2 and the midpoint 3 is then allowed; m=5 cannot restrict 2. The odd and one-step cases give at least 1/4, except possibly m=3,M=4; for m3,M4 we have d=3, B empty, and midpoint allowed. Thus for every m≥3, M>1 the grid attains clearance **exactly 1/m**, strictly above the (m+1)-runner conjectured bound 1/(m+1).

The exceptional M=1 is exactly t=1 and v=m r, integer r≥1. The named tail witness τ=r/(mr+1) gives r/(mr+1)≥1/(m+1), strict unless r=1. This last case is the full AP {1,...,m} and has exact maximum 1/(m+1) by the ordinary pigeonhole argument. Scale back by dividing time by the original gcd. Hence the entire AP-plus-one-outsider family satisfies the lonely-runner bound and is strict except the full AP, without imposing V/t→∞ or primality of m. This is not the general LRC or an exact maximum formula for every outsider, only the exact best restricted-grid read.

## Direct exhaustive check

32074 primitive triples m=2..30,t≤30,v≤60, including some duplicate-core speeds harmless for the grid statement; 4635041 literal grid points counted. Every lift histogram and best signed midpoint distance agrees; all 30827 nonexceptional m≥3 rows attain 1/m; 171 exceptional M=1 rows. The m=2 case is included for verification of the grid formula alone, not the asserted 1/m certificate (e.g. M=4 cannot).

Three archive lenses: [harmonic loose witness gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28141-L28149) keeps literal phase inequalities; [scale-invariance ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41531-L41539) retains the common modulus; [cycle-rich safe deletion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68211-L68219) is a contrast between preserving a property and preserving literal labels. The [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) suggests recording the exact residue fibers, not merely the existence count.

## Replay
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}\nfunction primeFactors(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}if(n>1)a.push(n);return a}\nlet checks=0,points=0,exception=0,strict=0,caseCounts={},examples=[];for(let m=2;m<=30;m++)for(let t=1;t<=30;t++)for(let v=1;v<=60;v++){if(gcd(t,v)!==1)continue;let d=gcd(v,m),M=m*t/d,pr=primeFactors(m),restricted=pr.filter(p=>M%p===0),removed=pr.filter(p=>M%p!==0);let mult=d;for(let p of removed)mult=mult/p*(p-1);let b;if(M%2)b=(M-1)/2;else if(restricted.every(p=>(M/2)%p!==0))b=M/2;else if(restricted.every(p=>(M/2-1)%p!==0))b=M/2-1;else b=M/2-2;\nif(M===1)b=0;let mx=0,cnt=new Uint16Array(M);for(let a=0;a<m*t;a++)if(gcd(a,m)===1){let z=(a*(v/d))%M;cnt[z]++;mx=Math.max(mx,Math.min(z,M-z));points++}if(mx!==b)throw Error(JSON.stringify({m,t,v,d,M,b,mx}));for(let z=0;z<M;z++)if(cnt[z]!==(restricted.every(p=>z%p!==0)?mult:0))throw Error('lift');\nif(M===1){exception++;if(!(t===1&&v%m===0))throw Error('exception')}else if(m>=3){if(m*b<M)throw Error('margin');strict++}\nconst key=M===1?'tail':M%2?'odd':b===M/2?'center':b===M/2-1?'one-step':'two-step';caseCounts[key]=(caseCounts[key]||0)+1;if(examples.length<6&&key==='two-step')examples.push({m,t,v,M,b});checks++}return{checks,points,exception,strict,caseCounts,examples};")());
```
