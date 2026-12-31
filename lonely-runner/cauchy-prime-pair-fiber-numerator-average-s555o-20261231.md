# Fine pair-pinch fiber: exact prime numerator average with zero-debt lanes (S555o)

Source [oracle:2026-06-01:S555o](https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2), HYP-2061. Its small reduced denominators are the ordinary sieve; the actual pair can retain a nontrivial common scale even when the reduced sum is small. This supplies an exact fine-fiber substitute, complementary to [Gauss's private-order peeling](https://github.com/eliottcassidy2000/each-problem/commit/1f4f20d65fc67d365e3ac3d31a071528e854f325).

Let n>=3, threshold h=1/n. Suppose two speeds are ga,gb where gcd(a,b)=1, and their normalized sum q=a+b is prime <=n. For j=1,...,q-1 the entire fiber of g times

    t_l=(j+q l)/(gq), 0<=l<g,

clears the marked pair: the phases of ga,gb are opposite nonzero q-residues. For every spectator w set e=gcd(w,g), d=g/e, z=w/e, and H=ceil(dq/n)-1.

## Exact fee per numerator

The phase image consists of d points with multiplicity e and numerator z j mod q in the denominator dq grid. To see this write w t_l=z(j+q l)/(dq); since gcd(z,d)=1 the coefficients of q permute the d residues. A phase is bad iff its signed numerator is in I=[-H,H] (integer endpoints). Since 2H+1<=dq and n>=3, no duplicate mod dq arises in I. Write r=zj mod q, 0<=r<q. The exact number of bad lifts contributed by this spectator is

    F_w(j) = e [ floor((H-r)/q) - ceil((-H-r)/q) + 1 ].

This formula is valid also for d=1. When dq<=n, H=0, so a spectator with q not dividing z pays ZERO fee for every nonzero numerator j, even if it is not itself a multiple of g. This explains the marked zero-debt lane hidden by the continuous-grid ceil bound.

## Exact mean and sufficient test

Since q is prime, if q does not divide z, r runs through the q-1 nonzero residues as j runs through them. The number of multiples of q in I is A=2 floor(H/q)+1. Thus

    mean_j F_w(j) = e(2H+1-A)/(q-1)   if q does not divide z,
                  = e A               if q divides z.

If the sum of these exact mean fees over all spectators is <g, some base numerator has total fee <g, so at least one of its marked lifts survives every spectator. At any selected j the number of surviving lifts is at least g-sum_w F_w(j). No statistical independence is assumed; this is only a union bound, but the integer residue condition is retained before averaging. The exact bad-lift subsets can be unioned when the fee bound fails. This extends the fine pair-pinch route without treating every speed as a random uniform residue or every denominator as invertible.

## Literal sieve-covered 13-speed example

Take n=14, g=6, q=7 with pair (6,36), and full bank

    {2,3,6,9,10,12,14,15,18,24,30,36,143}.

It is primitive, covers every maximal sieve divisor 8,9,10,11,12,13,14, and hence no q<=14 works. The directional fees on the six base numerators are (4,3,5,5,3,4), averaged fee exactly 4<g=6; the corresponding sets of safe l are {1,4},{0,2,3},{4},{1},{2,3,5},{1,4}. The three nontrivial lanes d=3, d=6 and zero-fee lanes yield fine witnesses (e.g. j=1,l=1 gives 4/21). The coarse unmarked charge e ceil(2d/n) for every spectator would miss this example. This is an illustration of the new criterion, not a new solution of the individual input by itself.

Exact finite replay for the displayed bank:
```js
let v=[2,3,6,9,10,12,14,15,18,24,30,36,143],g=6,q=7,n=14;
function gcd(a,b){return b?gcd(b,a%b):a}
for(let j=1;j<q;j++){
 let fee=0,safe=[];
 for(let w of v){
   let e=gcd(w,g),d=g/e,z=w/e,H=Math.ceil(d*q/n)-1,r=z*j%q;
   let f=e*(Math.floor((H-r)/q)-Math.ceil((-H-r)/q)+1);
   let actual=0;
   for(let l=0;l<g;l++){
     let a=j+q*l,s=w*a%(g*q);
     if(n*Math.min(s,g*q-s)<g*q)actual++
   }
   if(f!==actual)throw Error("fee");fee+=f;
 }
 for(let l=0;l<g;l++)if(v.every(w=>{let z=w*(j+q*l)%(g*q);return n*Math.min(z,g*q-z)>=g*q}))safe.push(l);
 console.log(j,fee,safe)
}
```

Three archive lenses: [CRT occupancy](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [two-erasure cover tradeoff](https://github.com/eliottcassidy2000/math/commit/8c5fd7d49462a48d2fa82d42c58f7898306851d0). The [fixed-core high peak](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1) is an explicit reason no fixed universal denominator cutoff can be assumed. The present compiler is a sufficient marked-prime-pair test; general LRC(14) remains open.
