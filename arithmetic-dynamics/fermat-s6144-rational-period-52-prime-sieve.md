# S6144 — 52-prime rational-period sieve, all denominators through twenty prime factors

Pass209/base1442. [Archive shared parameter and period-six gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quadratic_cycle_synchronization_20261125/QUADRATIC-CYCLE-SYNCHRONIZATION.md). Extend the arithmetic screening only. Rational cycles of period >3 remain unproved impossible.

For f_z=x²-z over Q, with reduced denominator of z equal d², apply the source's cited Eliahou–Fares and Zieve constraints: for period n>=3, 4|d; for n>6, 3|d. At a good prime p>=5, period must be m or m*r where m is a cycle length modulo p, r the multiplicative order of its nonzero multiplier (zero multiplier only permits m). The source establishes these conditions; this note only extends the finite modular replay. Periods4 and5 are excluded by the classical theorems in the source.

**Result:** for omega(d)<=20, the only possible n>3 are those in the table with required prime count<=omega(d). Counts are lower bounds, and exact for THIS 52-prime screen. None is asserted realized.

| n | required count | forced prime set from the screen |
|---:|---:|---|
|6|2|2,5|
|8|6|2,3,7,11,19,23|
|7|8|2,3,5,7,11,13,17,23|
|9|9|2,3,5,7,11,13,17,23,29|
|12|11|2,3,5,7,11,17,23,29,31,41,43|
|10|12|2,3,5,7,13,17,19,29,37,47,53,59|
|11|12|2,3,5,7,11,13,17,19,31,37,43,79|
|14|16|2,3,5,7,11,13,17,19,23,31,37,41,53,67,73,139|
|15|16|2,3,5,7,13,17,19,23,29,37,43,47,53,73,89,107|
|16|17|2,3,5,7,11,13,19,23,29,31,43,47,53,59,61,67,83|
|20|17|2,3,5,7,13,17,19,23,43,47,59,67,73,79,103,127,139|
|13|18|2,3,5,7,11,13,17,19,23,29,31,37,41,43,59,61,83,109|
|18|19|2,3,5,7,11,13,17,23,29,41,47,53,59,67,71,83,89,97,113|

In particular budgets six and seven leave exactly periods6,8; budget8 adds7; budget9 and10 add9. With omega<=10 the only possible higher periods are 6,7,8,9. A six-cycle has 13 distinct projective preperiodic sites as in the source; a seven-, eight-, nine-cycle would have at least 15,17,19 respectively by the same sign-mate argument. These implications are not Poonen's conjecture itself.

## Exact finite proof and replay
For every prime5 through251 (52 primes) and every z residue, take the directed functional graph f(x)=x²-z mod p. Peeling indegree-zero vertices leaves its cycles. Calculate each cycle length and product of 2x on its own sites. Add m and (if nonzero) m*r to the allowed set for p. Any missing n forces p|d. No mixing tags across cycles or parameters. Independent path-visit and indegree-peel implementations agree on all 6076 maps and 19184 reduced cycles. For n>251*250=62750, ALL 52 tested primes block it, since m<=p,r<=p-1. Thus the finite interval covers every n for omega<=20, even without the source's bound n<=2^omega+2. All listed n satisfy that additional bound.

Dependency-free JavaScript replay:

```js
let primes=[], allowed=[];
for(let p=5;p<=251;p++){
  let prime=true; for(let i=2;i*i<=p;i++)if(p%i===0)prime=false;
  if(!prime)continue; primes.push(p);let S=new Set();
  for(let z=0;z<p;z++){
    let nxt=Array.from({length:p},(_,x)=>(x*x-z+p)%p);
    let deg=Array(p).fill(0);for(let y of nxt)deg[y]++;
    let Q=[];for(let x=0;x<p;x++)if(!deg[x])Q.push(x);
    for(let i=0;i<Q.length;i++){let y=nxt[Q[i]];if(--deg[y]===0)Q.push(y)}
    for(let x=0;x<p;x++)if(deg[x]>0){
      let y=x,m=0,L=1;
      do{deg[y]=0;m++;L=L*2*y%p;y=nxt[y]}while(y!==x);
      S.add(m);if(L)for(let r=1,b=L;r<p;r++,b=b*L%p)
        if(b===1){S.add(m*r);break;}
    }
  }allowed.push(S);
}
for(let n=6;n<=251*250;n++){
  let required=n===6?[2]:[2,3];
  for(let j=0;j<primes.length;j++)if(!allowed[j].has(n))required.push(primes[j]);
  if(required.length<=20)console.log(n,required);
}
```

## Cross-archive routes
- Source's conductor-seven norm for exact rational period-three: finite-prime split constraints are not enough to guarantee an absolute orbit.
- S6137 common evaluation packet: the same nonlinear parameter must survive every local witness; pooling independent primitive polynomials can invent fixed prime divisors.
- S6140 split ideal allocations: required bad-prime sets are a local obstruction, not a universal gluing of discrete and real data.
- [Noether's exact context quotient and reciprocal lift](https://github.com/eliottcassidy2000/each-problem/commit/b8b28d510fc974cfa5090b143af10b040f4adf50) keeps the marked reciprocal atoms; the finite field screen likewise keeps multiplier and cycle together. Compare [KPS marked 13-read context](https://github.com/eliottcassidy2000/each-problem/commit/895dbbaa26c4c226e8d3eee3fbbdea086ceff898) where a bounded state is actually sufficient.

Open: actual rational lifting for any surviving period, uniform bound with no denominator-prime budget, and full Poonen classification.
