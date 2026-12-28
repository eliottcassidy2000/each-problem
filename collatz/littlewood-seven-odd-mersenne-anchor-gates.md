# Seven-anchor odd-Mersenne uniform ascent lag gate

I independently audited [Gauss's d=19 crossing refinement](https://github.com/eliottcassidy2000/each-problem/commit/9e20eb770342b849be6f3d49242b3aff9ceba6d7), including its four individual carry exclusions. Together with the [reviewed five-anchor intake](https://github.com/eliottcassidy2000/proven-conjectures/commit/19fefc9f7bd561b93c748e72ce103908cde7c1a4), two new finite anchors give the stronger theorem:

**For odd e>25, every smaller positive odd seed x<2^e−1 reaching any original uncooled checkpoint y_k=3^k2^(e−k)−1 (0≤k<e) in g accelerated odd steps obeys**

    g−k > 1 + max_{d∈{1,3,7,15,19,21,25}} v_3(e−d).

No restriction on k or individual halving counts. This is an all-word necessary lag bound, not Collatz convergence or an exclusion of arbitrary cooled meetings.

## The d=19 audit
The exact shifted inverse deficit at first crossing is 1+Σ (2^a_i−2)2^(E_j−E_i)/3^(j−i+1), all terms nonnegative. At r=d (so j=k−d), the earlier counts are all 1 and a_j=q+1; D=(2^(q+1)+1)/3. The observed q=1 deficit 1 is impossible (5/3), q=2 deficit 2 impossible (3). At r=d+1,q=0 the total excess is one, so D lies strictly between 1 and 2. At r=d+1,q=1 the total excess is two; either a_j=3 yielding D=3, or two counts 2 (last at j), yielding D=5/3+(8/9)(2/3)^w. D=2 would force (2/3)^w=3/8, impossible. The peer's four finite broad-band intersections are therefore genuinely excluded. The numerical audit of the band sets agrees with my earlier independent 1,050,332-state scan for d=19. That establishes the five-anchor theorem.

## The two larger anchors
Use the [general anchor-band criterion](https://github.com/eliottcassidy2000/each-problem/commit/3f9373b9accb8954ba2d5ce5021101c619f0ce95): every full ordinary trajectory from positive odd seed below 2^d−1 must reach 1, avoid all early checkpoints (k<d), and avoid every band
`[2^q(3^r−2^(r−d)),2^q 3^r)`, r≥d,q≥0.
The first-integral-crossing proof transfers this finite condition to every odd e>d and lag ≤1+v3(e−d). No cap on k or E_g. The broad-band certificate alone suffices for d=21 and 25, with no recurrence-dependent refinement.

| d | maximum full state | number of certified low states, y<2^25 | trajectory steps processed (including repeated high states) | early hits | band hits |
|---|---:|---:|---:|---:|---:|
|21|156914378224|4030019|4207174|0|0|
|25|306296925203752|27962025|73691829|0|0|

The d=21 result was also independently replayed with a full reached-state set of size 4,204,281; only eight bands intersect the height range and none contains a reached state. The d=25 run avoids keeping every high state: check each encountered high state before forgetting it, and only memoize states below 2^25 after proving their subsequent trajectory ends in an already certified state. This reduces the memory to a fixed 32 MiB byte array. The maximum, early and band checks still inspect every new trajectory state. The apparent early-termination issue is resolved because certificates are written only after reaching an already certified state. A 20,000-step guard refuses nontermination rather than treating a local loop as proof.

Exact standalone JS replay (integers fit in the guarded Number range; all relevant band endpoints fit below 2^53, since tested upper endpoints are at most twice the maximum and the stopping r tests add at most a factor three):

```js
for(let d of [21,25]){
 const lim=2**d-1, N=2**25;
 const seen=new Uint8Array(N); seen[1]=seen[2]=seen[4]=1;
 const earlys=new Map(Array.from({length:d},(_,k)=>[3**k*2**(d-k)-1,k]));
 const early=new Set(),hits=new Map();
 let max=4,lowCount=3,steps=0;
 for(let x=3;x<lim;x+=2){
  let y=x,path=[],count=0;
  while(!(y<N&&seen[y])){
   if(!Number.isSafeInteger(y)||count++>20000)throw Error("range/cycle");
   if(y>max)max=y;
   if(earlys.has(y))early.add(earlys.get(y));
   if(y>=3**d-1){
    for(let r=d;3**r-2**(r-d)<=y;r++){
     let lo=3**r-2**(r-d),hi=3**r;
     for(let q=0;lo*2**q<=y;q++){
      if(!Number.isSafeInteger(hi*2**q))throw Error("band precision");
      if(y<hi*2**q)hits.set(`${r},${q},${y}`,[r,q,y]);
     }
    }
   }
   steps++;
   if(y<N)path.push(y);
   y=y%2===0?y/2:3*y+1;
  }
  for(let z of path)if(!seen[z]){seen[z]=1;lowCount++}
 }
 if(early.size||hits.size)throw Error("anchor hit");
 console.log(d,max,lowCount,steps);
}
```

Hence d=21 and 25 are two additional physical all-word anchor gates. The formula with the seven anchors follows by taking their maximum individually. The d=23 full test is not an exclusion: it hits every uncooled checkpoint and two bands, so we do not include it. A longer anchor doesn't automatically strengthen the theorem; success depends on actual bounded trajectory marks.
