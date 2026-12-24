# S203 — Exact joint primitive ideal and signed boundary clock

[S203 hidden-statement ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46276) distinguishes q≤13 direct witness currency from q=14 boundary currency. The question is whether their hidden sidecars can actually be glued in one primitive physical speed row. We give the all-order answer, including the exceptional empty signed register.

## Definitions and theorem

Take N≥4, n=N−1, and n distinct positive speeds with gcd 1. Let I be the occupied-denominator ideal on P={2,…,n}, containing q iff some speed is divisible by q. For the boundary clock q=N forbid speeds divisible by N, and retain S⊂(Z/N)^×, the support of unit residues among actual speeds (not just the folded count).

At a primitive phase a/N, all speeds have distance ≥1/N. It is strictly safe iff neither a^-1 nor -a^-1 belongs to S. Exactly one sign present gives a one-sided binding (the positive sign is increasing locally); both signs present give a local maximum at threshold, with opposite binding slopes. Nonunit residues cannot attain distance 1/N at a primitive phase. Thus the three-way boundary register with named signs is equivalent to S.

**Joint realizability theorem.** Every divisor ideal I and every NONEMPTY S are jointly realizable by a primitive n-speed row avoiding multiples of N. The empty S is jointly realizable under the same conditions iff:
1. I contains at least two distinct prime divisors of N;
2. for every maximal q∈I with gcd(q,N)=1, some prime p|N has every divisor d of pq with 2≤d≤n in I.

Proof. Necessity for S empty: every speed has a prime divisor of N; gcd1 prevents all speeds sharing one prime, hence at least two such primes occur. A witness speed divisible by a maximal unit q must also be divisible by p|N, requiring the truncated divisor downset of pq. No other condition is needed. For nonempty S, split maximal elements of I into c units and t nonunits. Choose each nonunit witness as q itself. Match unit maximal q witnesses to desired residues r∈S, jointly covering all c unit q labels and all |S| required residue labels using max(c,|S|) slots. When a slot has named q and r choose speed q times a multiplier congruent to rq^-1 mod N and coprime to every prime ≤n (CRT, imposing local nonzero conditions). For a slot without q use q=1. No forbidden denominator is introduced, and all r appear. The slot count t+max(c,|S|)≤n: t+c≤n, while t≤n−φ(N). Fill unused slots by distinct positive integers with any required unit residue and no prime factor ≤n. To ensure gcd1 reserve a residue-only slot (q=1): if c<|S| then such a slot is already available, and if c≥|S| append one slot, since t+c≤n−1. This keeps total count ≤n. Choose its speed coprime to every prime ≤n and then choose every other witness and fill to avoid all its prime factors (none of those primes divides N because N's prime divisors are ≤n except when N is prime, in which case the chosen residue is unit). Nonunit q itself is already coprime to that anchor. This proves primitivity within budget.

For S empty, choose each nonunit maximal q as q; for coprime maximal q use pq guaranteed by (2). Neither is divisible by N: N has at least two prime divisors by (1), and q is coprime to N in the latter case. The generated divisor ideal is exactly I. Add the two named prime divisors of N present in I, unless already in the row. They certify gcd1. There are at most ceil(n/2) maximal q (partition into doubling chains starting with 2 and odd integers ≥3), so at most ceil(n/2)+2≤n as N≥6 in this case. Fill using distinct multiples of one named prime with all other prime factors >n, avoiding multiples of N. Such speeds introduce no forbidden denominator, have no unit residue, and leave primitive gcd1. QED.

## N14 exact census

There are 504 ideals and six unit residues {1,3,5,9,11,13}. All 504×63=31,752 nonempty-support pairs are physically realizable, with at most 13 speeds. Empty S requires 2,7∈I and every maximal odd q≠7 to have either truncated divisor set of 2q or of 7q contained in I. Exactly 228 ideals pass, so 31,980 signed-boundary/primitive-ideal joint types. Without gcd1 the empty-support number is 356 (at least one of 2,7 instead of both). For example I={2,3,7} passes through the witness 21 for q3, along with 2 and 7; I={2,3} cannot be primitive with empty S.

```js
let qs=Array.from({length:12},(_,i)=>i+2),n=qs.length;
let up=qs.map(q=>qs.reduce((s,r,i)=>s|(r%q===0?1<<i:0),0)),down=qs.map(q=>qs.reduce((s,r,i)=>s|(q%r===0?1<<i:0),0));
let ideals=0,empty=0,primitive=0;
for(let I=0;I<1<<n;I++){
 if(!qs.every((q,i)=>!(I&(1<<i))||(I&down[i])===down[i]))continue;ideals++;
 let ar=qs.filter((q,i)=>I&(1<<i)),max=qs.filter((q,i)=>(I&(1<<i))&&(I&up[i])===(1<<i));
 let ok=x=>qs.every((d,i)=>x%d!==0||!!(I&(1<<i)));
 if((ar.includes(2)||ar.includes(7))&&max.every(q=>q%2===0||q%7===0||ok(2*q)||ok(7*q))){
 empty++;if(ar.includes(2)&&ar.includes(7))primitive++;
 }
}
console.log({ideals,empty,primitive,total:ideals*63+primitive});
```

## Consequences and provenance

The q<N deck cannot determine the signed q=N register even for a primitive row: FIX any ideal and all 63 nonempty signed registers are available. Exact local boundary maximum does not imply global tightness. Conversely the q=N register has a genuine global-factor dependence at its empty corner (two different prime factors permit primitive rows). Sources: [S200 divisor oracle](https://github.com/eliottcassidy2000/each-problem/commit/deb58dca8654919aa8aceaa5b40b2398db00895b), [S202 query budget](https://github.com/eliottcassidy2000/each-problem/commit/63958912218d88da0364da0961636783a1c56367), S53's both-sign local binding, S54's primitive divisibility compensation and S203's S134 hidden fold warning. Peer Bernhard's S29 balanced contiguous class-coloring bound similarly needs marked class geometry rather than its scalar. Here the exact signed register can vary freely over the prior ideal except at an empty corner. No claim about unrestricted LRC. Next target actual named multiplicities and q=N+1 joint occupancy.
