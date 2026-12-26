# Pass 485 — the free-second-prime zero loophole and exact higher 7-adic lift law

Source [Boxeph S136](https://github.com/eliottcassidy2000/math/commit/ac19fc97beae2d1798b36e8d85708e2bdfc0f434). Its 25-base p191 greedy experiment found one witness (failure is not refutation); at p43→61 it reports 20/20 greedy and 464/8000 random survival. The later [mechanical conflict repair](https://github.com/eliottcassidy2000/math/commit/51a2bc219210d00468cd1870830e0c503fec102b) changes no mathematics. Atlas [shared shore before CRT product](https://github.com/eliottcassidy2000/abstract-structures/commit/d457c46582faf4a37ea2cd089b6f1370e108005d): conditional independence preserves the common marked register.

## Exact audit of the archived 20/20 second-prime result

In the archived p43 witness-building code, per-slot p43 unit option coverage on 301 reflected phases for c mod14 of gcd(14,c)=1,2,7,14 is respectively 43,43,45,49. Its zero penalty is 3. Therefore at the very first greedy move, c=0 has score 46, strictly above every other option (≤45). Every successful first-prime skeleton contains at least ONE c14=0. In the second-prime code, c61 ranges over 0,...,60, INCLUDING zero. Such a slot admits literal v=0 mod854; its mask covers all 427 reflected phases. The second greedy routine always picks that all-covering option first. Each of the 20/20 reported successes is therefore automatic and cannot establish nontrivial p61-unit conjunction feasibility. The pure-61 cover check likewise passes trivially. This is a code-level proof, without needing to reproduce its Python random sequence.

For z slots with c14=0, independent uniform c61 choices already give probability 1-(60/61)^z of a literal zero quotient. For z=1,2,3,4 the exact probabilities are about 1.64%, 3.25%, 4.84%, 6.40%. The original 5.8% is not evidence for a unit-conditioned survival rate. We do not assert all original 464 successes were zero without replaying their original random sequence.

## Independent matched-method audit, p61 units enforced

Use 20 independent level-one p43 bases built by greedy coverage, pad to13, then find a p43 lift by the same gain score (zero penalty3, at most400 restarts). In the second stage compare 400 uniform residue samples with possible zero and 400 samples restricted to p61 units, per skeleton; also run greedy with p61 units only, up to300 restarts, no zero penalty. In this **new**, fixed-seed JS experiment, all 20 p43 skeletons certified. Unrestricted random hits **430/8000**, all 430 had literal v=0, none had any other successful configuration. Unit random hits **0/8000**; unit-only greedy actually verifies **13/20**. The seven failures remain undecided, not exclusions. Expected literal-zero hits conditional on the 20 actual skeletons =446.47068726, close to observed430. This repairs the question rather than misreporting the original sample.

Replay dataset (p43 physical residue arrays, shared c14 skeleton, raw/zero/unit hits, and 13 actual p61 unit witnesses; each p43 row is p-unit, each successful p61 row p-unit):
```json
[{"base":[3,4,5,9,11,12,12,15,17,19,20,21,21],"v43":[175,434,435,224,140,141,399,574,533,406,364,322,21],"cs":[7,0,1,0,0,1,7,0,1,0,0,0,7],"z":7,"counts":{"raw":43,"zero":43,"blocked":43,"unit":0},"unitGreedy":[21,784,1,644,560,1,623,252,1,112,812,672,665]},{"base":[2,3,5,6,7,12,15,16,16,17,20,20,21],"v43":[217,175,91,49,7,399,574,575,532,490,63,407,322],"cs":[7,7,7,7,7,7,0,1,0,0,7,1,0],"z":4,"counts":{"raw":24,"zero":24,"blocked":24,"unit":0},"unitGreedy":[245,763,707,35,301,721,434,1,476,56,343,1,700]},{"base":[2,3,4,5,12,14,15,16,17,18,18,20,21],"v43":[217,175,477,91,399,14,574,231,490,147,448,63,21],"cs":[7,7,1,7,7,0,0,7,0,7,0,7,7],"z":4,"counts":{"raw":29,"zero":29,"blocked":29,"unit":0},"unitGreedy":[721,343,1,91,357,112,14,749,476,175,700,245,245]},{"base":[1,3,4,6,9,10,11,11,14,14,15,19,20],"v43":[259,519,133,49,525,225,140,183,315,14,273,105,364],"cs":[7,1,7,7,7,1,0,1,7,0,7,7,0],"z":3,"counts":{"raw":15,"zero":15,"blocked":15,"unit":0},"unitGreedy":null},{"base":[3,4,6,9,10,11,12,14,15,16,18,21,21],"v43":[175,133,49,525,483,183,399,315,273,231,448,21,365],"cs":[7,7,7,7,7,1,7,7,7,7,0,7,1],"z":1,"counts":{"raw":5,"zero":5,"blocked":5,"unit":0},"unitGreedy":[231,7,497,189,679,1,749,455,609,343,112,721,1]},{"base":[2,3,5,8,9,12,13,14,14,16,18,18,21],"v43":[217,175,392,309,224,399,357,14,57,231,147,491,21],"cs":[7,7,0,1,0,7,7,0,1,7,7,1,7],"z":3,"counts":{"raw":17,"zero":17,"blocked":17,"unit":0},"unitGreedy":null},{"base":[2,4,6,8,9,11,11,13,14,15,19,20,21],"v43":[518,133,49,567,525,183,140,99,315,273,406,364,365],"cs":[0,7,7,7,7,1,0,1,7,7,0,0,1],"z":4,"counts":{"raw":26,"zero":26,"blocked":26,"unit":0},"unitGreedy":null},{"base":[1,6,8,11,12,13,15,16,17,17,18,19,21],"v43":[259,49,567,441,141,357,273,532,189,533,448,105,21],"cs":[7,7,7,7,1,7,7,0,7,1,0,7,7],"z":2,"counts":{"raw":12,"zero":12,"blocked":12,"unit":0},"unitGreedy":[7,161,455,791,1,21,77,770,35,1,224,147,665]},{"base":[1,2,3,5,7,10,10,12,13,14,15,16,17],"v43":[560,518,175,91,308,483,225,399,357,315,273,532,189],"cs":[0,0,7,7,0,7,1,7,7,7,7,0,7],"z":4,"counts":{"raw":28,"zero":28,"blocked":28,"unit":0},"unitGreedy":[616,504,749,245,56,301,1,763,819,707,245,434,63]},{"base":[2,4,5,6,7,8,9,13,14,16,17,18,21],"v43":[518,133,91,49,7,567,525,357,315,575,490,491,322],"cs":[0,7,7,7,7,7,7,7,7,1,0,1,0],"z":3,"counts":{"raw":20,"zero":20,"blocked":20,"unit":0},"unitGreedy":[238,749,763,567,483,7,777,553,441,1,406,1,658]},{"base":[3,4,4,4,5,8,9,11,12,13,15,15,21],"v43":[476,434,477,133,392,567,525,441,98,56,273,15,322],"cs":[0,0,1,7,0,7,7,7,0,0,7,1,0],"z":6,"counts":{"raw":33,"zero":33,"blocked":33,"unit":0},"unitGreedy":[42,518,1,595,574,651,455,119,602,392,525,1,532]},{"base":[1,2,7,8,9,10,14,16,16,17,18,19,21],"v43":[259,217,7,266,525,483,57,231,575,189,147,105,322],"cs":[7,7,7,0,7,7,1,7,1,7,7,7,0],"z":2,"counts":{"raw":15,"zero":15,"blocked":15,"unit":0},"unitGreedy":[21,791,259,644,721,623,1,581,1,7,567,805,28]},{"base":[2,5,6,6,6,7,9,10,12,14,16,17,20],"v43":[518,392,350,393,393,308,224,483,399,14,231,490,364],"cs":[0,0,0,1,1,0,0,7,7,0,7,0,0],"z":8,"counts":{"raw":44,"zero":44,"blocked":44,"unit":0},"unitGreedy":[686,154,728,1,1,322,406,245,343,658,357,14,714]},{"base":[1,2,3,3,7,10,12,16,17,17,19,20,21],"v43":[259,217,476,175,308,182,399,231,189,533,105,407,21],"cs":[7,7,0,7,0,0,7,7,7,1,7,1,7],"z":3,"counts":{"raw":19,"zero":19,"blocked":19,"unit":0},"unitGreedy":[791,357,154,805,420,266,343,371,91,1,133,1,245]},{"base":[1,1,5,6,7,7,8,10,11,15,17,18,21],"v43":[1,259,91,350,7,351,266,483,140,574,490,147,21],"cs":[1,7,7,0,7,1,0,7,0,0,0,7,7],"z":5,"counts":{"raw":31,"zero":31,"blocked":31,"unit":0},"unitGreedy":[1,413,77,448,581,1,56,175,98,126,70,133,539]},{"base":[1,2,3,5,7,9,12,13,14,16,16,18,21],"v43":[259,217,476,91,7,525,399,357,57,532,575,491,322],"cs":[7,7,0,7,7,7,7,7,1,0,1,1,0],"z":3,"counts":{"raw":16,"zero":16,"blocked":16,"unit":0},"unitGreedy":null},{"base":[2,6,8,10,11,11,12,13,14,15,16,18,20],"v43":[217,350,567,182,183,441,399,357,315,15,575,147,63],"cs":[7,0,7,0,1,7,7,7,7,1,1,7,7],"z":2,"counts":{"raw":17,"zero":17,"blocked":17,"unit":0},"unitGreedy":null},{"base":[1,1,4,6,8,9,10,11,12,13,14,20,21],"v43":[259,1,477,49,567,525,182,441,399,357,14,63,365],"cs":[7,1,1,7,7,7,0,7,7,7,0,7,1],"z":2,"counts":{"raw":8,"zero":8,"blocked":8,"unit":0},"unitGreedy":null},{"base":[1,3,4,5,6,7,7,8,9,10,11,15,21],"v43":[259,476,133,91,49,7,351,567,525,483,140,273,365],"cs":[7,0,7,7,7,7,1,7,7,7,0,7,1],"z":2,"counts":{"raw":14,"zero":14,"blocked":14,"unit":0},"unitGreedy":[469,518,357,651,609,455,1,735,329,161,728,7,1]},{"base":[2,3,4,5,7,8,13,14,15,17,18,20,21],"v43":[217,175,477,91,7,567,99,315,15,490,147,63,322],"cs":[7,7,1,7,7,7,1,7,1,0,7,7,0],"z":2,"counts":{"raw":14,"zero":14,"blocked":14,"unit":0},"unitGreedy":null}]
```

Direct verifier (Python): put the JSON above in data.json, then
```python
import json
from math import prod
R=json.load(open('data.json'))
def improper(V,Q,T):
    return all(any(min(v*b%Q,-v*b%Q)<=T for v in V) for b in range(1,Q//2+1))
for r in R:
    assert improper(r['v43'],602,43)
    assert all(v%43 for v in r['v43'])
    assert [v%14 for v in r['v43']]==r['cs']
    if r['unitGreedy'] is not None:
        assert all(v%61 for v in r['unitGreedy'])
        assert [v%14 for v in r['unitGreedy']]==r['cs']
        assert improper(r['unitGreedy'],854,61)
assert sum(r['unitGreedy'] is not None for r in R)==13
```

Experiment reproducible by the following JS PRNG and search (exact integer masks; JS seed arithmetic; same interleaving order as initial run).
```js
function pop(x){let c=0;while(x){let z=Number(x&0xffffffffn)>>>0;z-=z>>>1&0x55555555;z=(z&0x33333333)+(z>>>2&0x33333333);c+=(((z+(z>>>4))&0x0f0f0f0f)*0x01010101)>>>24;x>>=32n}return c}
const dist=(x,q)=>Math.min(x%q,q-x%q);
function masks(p){let Q=14*p;return Array.from({length:p},(_,r)=>Array.from({length:14},(_,c)=>{let v=r;while(v%14!==c)v+=p;let m=0n;for(let b=1;b<=7*p;b++)if(dist(v*b,Q)<=p)m|=1n<<BigInt(b-1);return {v,r,c,m}}))}
let a43=masks(43),a61=masks(61),f43=(1n<<301n)-1n,f61=(1n<<427n)-1n,seed=13643;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
function base43(){let unc=new Set(Array.from({length:21},(_,i)=>i+1)),a=[];while(unc.size){let b=unc.values().next().value,opts=Array.from({length:21},(_,i)=>i+1).filter(r=>dist(r*b,43)<=3),r=opts[rand(opts.length)];a.push(r);for(let x of unc)if(dist(r*x,43)<=3)unc.delete(x)}while(a.length<13)a.push(rand(21)+1);return a.length===13?a.sort((a,b)=>a-b):base43()}
function greedy(slots,full,tries,pen){for(let t=0;t<tries;t++){let u=full,free=Array.from({length:13},(_,i)=>i),sel=Array(13);while(u&&free.length){let best=-1,cand=[];for(let i of free)for(let o of slots[i]){let g=pop(o.m&u),sc=g-(o.c===0?pen:0);if(sc>best){best=sc;cand=[[i,o]]}else if(sc===best)cand.push([i,o])}if(!cand.length)break;let [i,o]=cand[rand(cand.length)];if(!(o.m&u))break;sel[i]=o;u&=~o.m;free=free.filter(x=>x!==i)}if(!u){for(let i of free)sel[i]=slots[i].find(o=>o.c!==0)||slots[i][0];return sel}}return null}
let rawHit=0,zeroHit=0,unitHit=0,greedyHit=0;
for(let i=0;i<20;i++){
 let base=base43(),w=greedy(base.map(r=>a43[r]),f43,400,3);
 if(!w)throw Error('first bank failed');
 let cs=w.map(o=>o.c),raw=cs.map(c=>a61.map(r=>r[c])),units=raw.map(a=>a.slice(1));
 for(let t=0;t<400;t++){
  let v=raw.map(A=>A[rand(A.length)]);
  if(v.reduce((m,o)=>m|o.m,0n)===f61){rawHit++;if(v.some(o=>o.v===0))zeroHit++}
  let u=units.map(A=>A[rand(A.length)]);
  if(u.reduce((m,o)=>m|o.m,0n)===f61)unitHit++;
 }
 if(greedy(units,f61,300,0))greedyHit++;
}
console.log(rawHit,zeroHit,unitHit,greedyHit); // 430 430 0 13
```

## Exact all-depth gate ladder (not a probability claim)

Let odd p≠7 and a≥1. For Q=7^a p the closed integer radius at tolerance1/14 is T=(7^(a−1)p−1)/2. The allowed interval [-T,T] contains exactly Q/7 consecutive integers, one of each residue modulo Q/7. Hence each previous-level product residue has exactly one allowed sevenfold lift. In CRT mod7^a vs p, fixing the p-residue gives exactly 7^(a−1) allowed residues mod7^a, projecting bijectively onto **all** residues mod7^(a−1). In particular at a=2 the seven allowed c49 occur one per c7, NOT the seven lifts of one forced c7. Indeed for p=43 and p-residue1 the accepted signed representatives are 1+j·43 for j=−3,…,3, and their mod7 residues are all seven. This corrects that specific wording in [S137 next-rung law](https://github.com/eliottcassidy2000/math/commit/d0693effcb4de086220344d5b37a14b71bece383); a whole higher-level cover still projects to a lower-level cover by embedding its phases, but the particular runner covering a phase need not project to the lower danger arc. For Q'=2·7^a p the band radius is Q'/14, and [-T,T] has Q'/7+1 integer points: one of each previous-level residue, except that the antipodal endpoint class Q'/14 occurs twice. If v,b are p-units, that class cannot occur because it is divisible by p. With nonunit v or b it can occur, so the endpoint mark cannot be discarded. This is a structural local coupling, not independent per-row survival or proof of a cage.

Numerical echoes: 854=14·61, 2107=49·43 and 301=7·43. [Prior 2107 digit-cycle return](https://github.com/eliottcassidy2000/math/commit/804770eda2e7053d01850502363d7cb8aa2b4693) is an unrelated bounded two-target tournament repair; [AMM offset 854 observer-elision](https://github.com/eliottcassidy2000/math/commit/4e004dd48a5e39f81b0164f90bb9e989d8574b1e) concerns a memory diagnostic not a completed closure; [61 CRT quarter-fold](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825) uses a distinct composite phase. Peer [two-root shared exponent criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798272903165099) motivates preserving the physical predicate when transferring a local finite-bank certificate. No unrestricted LRC or Collatz proof.
