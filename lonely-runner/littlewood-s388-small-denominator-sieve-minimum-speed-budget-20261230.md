# Exact speed budget of the small-denominator divisor sieve

[S388](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59680-L59690) proves that any open-cover counterexample at 1/n must have a speed divisible by each denominator 2,...,n. We determine the exact minimum *sum of distinct speeds* satisfying this necessary condition, including the mandated number n-1 of moving runners. It is not a sufficient cover certificate.

Put m=floor(n/2), T={m+1,...,n}. Every smaller positive integer j<=m divides some member of T: use its largest multiple <=n, which exceeds n-j>=m. So the sieve is exactly the problem of assigning every member of T to a speed divisible by it.

## No grouping discount in a dyadic divisor band

For any v, the sum of all distinct members of T dividing v is <=v, with equality only if v is itself a member of T and it is the sole assigned divisor. If v<=n, there is at most one such divisor (since two multiples of any member of T would exceed n). If v>n, each ratio v/t is an integer in [v/n,2v/n). Let K=ceil(v/n)>=2. The possible ratios are in K,...,2K-1. Hence the sum of assigned divisors divided by v is at most sum_(k=K)^(2K-1) 1/k<1: there are K terms, each <=1/K, and at least one strictly smaller. This is the literal harmonic bound, not a probabilistic sieve estimate.

## Exact minimum with n-1 distinct speeds

For n>=3, among all n-1 distinct positive speeds satisfying the sieve, the unique minimum-sum set is

    V_min = {1,...,m-1} union {m+1,...,n}

and its sum is n(n+1)/2 - m.

Proof: for each t in T which already occurs in the speed set, assign it to itself. Assign the remaining targets to any supplied multiple. Each speed assigned a group of targets is at least their combined sum by the dyadic-band bound. Replace each such carrier by its assigned targets. The result contains T and all unassigned speeds; these are distinct, since any unassigned speed in T was originally assigned to itself. Its cardinality is at least the original n-1. Remove enough unassigned speeds to restore n-1; there are enough because |T|<=n-1 for n>=3. Sum cannot increase, and strictly decreases if there was any carrier greater than n. Once T is included, minimize the remaining m-1 slots by using 1,...,m-1. Equality forces exactly V_min. This proves the global minimum and uniqueness, independently of how many large candidate carriers are allowed.

The minimum for the sieve with unrestricted number of carriers is simply sum(T), uniquely achieved by T itself by the same proof.

## Even the minimum-sum gate configuration has a positive gap

For n>=4, take m=floor(n/2)>=2 and x=1/m+h. For every retained speed j divisible by m, the least is 2m (the speed m is omitted); choose h>=1/(2mn). For j not divisible by m, the base distance at 1/m is at least 1/m. If n is odd, take h<=(n-m)/(m n²). Then for j<=n all nonmultiples have distance at least 1/n. The upper endpoint exceeds 1/(2mn) because 2(n-m)>n. All multiples have jh<=n*h<1-1/n. For n even, n=2m itself is a multiple, so for the nonmultiples one may instead use h<=(n-m)/(mn(n-1)); again this is strictly larger than the lower bound, and all multiples remain safe. Thus there is a positive interval. For n=3 the minimum set {2,3} gives at x=1/5 height 2/5>1/3 directly.

The precise conclusion is that full compliance with every small-denominator gate, even at the unique least total speed, does not approach an open-cover proof. A sieve optimum has explicit positive clearance. This separates arithmetic operation-shadow closure from physical endpoint debt.

## Small exact audit

The following verifies the optimum on all n-1 subsets of [1,2n] for n=3,...,9, and the positive gap by exact rational midpoint inequalities.

```javascript
let rows=[],checks=0;
for(let n=3;n<=9;n++){
  let m=Math.floor(n/2),best=Infinity,ties=0,winner;
  function rec(A,z){
    if(A.length===n-1){checks++;
      for(let j=m+1;j<=n;j++)if(!A.some(v=>v%j===0))return;
      let s=A.reduce((x,y)=>x+y,0);if(s<best){best=s;ties=1;winner=A}else if(s===best)ties++;
      return
    }
    for(let v=z;v<=2*n-(n-1-A.length)+1;v++)rec([...A,v],v+1)
  }
  rec([],1);
  if(best!==n*(n+1)/2-m||ties!==1||winner.includes(m))throw Error(n);
  rows.push([n,best,ties])
}
let midpointChecks=0;
for(let n=4;n<=100;n++){
  let m=Math.floor(n/2),l=2*m*n,r=m*n*(n%2?n:n-1),u=n-m;
  let den=2*l*r*m,num=2*l*r+m*(r+u*l);
  for(let j=1;j<=n;j++)if(j!==m){let z=j*num%den;
    if(n*Math.min(z,den-z)<=den)throw Error([n,j]);midpointChecks++}
}
console.log({checks,rows,midpointChecks})
```

59,274 enumerated speed subsets and 4,947 exact positive midpoint inequalities passed.

Scope: optimizes a necessary arithmetic sieve, not actual LRC feasibility.
