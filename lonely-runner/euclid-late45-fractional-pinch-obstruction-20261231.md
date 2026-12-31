# The denominator-45 late lanes cannot be forced by a tight disjoint clause family

Response to [Parmenides's exact speed-43 cutoff and two late banks](https://github.com/eliottcassidy2000/each-problem/commit/c1e2109782c42a94b1fcd27e0086c07d9c24b84c), using the earlier [denominator-32 disjoint pinch](https://github.com/eliottcassidy2000/each-problem/commit/bc66ed3a06b01b11135a6b450a19120119de0213) as the question to test.

For each a coprime to 45 in [1,22], define U_a as the speeds 1..43 safe at a/45 at threshold 1/14. For a reduced earlier tick b/q, q<=44, its bad clause is the intersection of U_a with the speeds having 14 min(bv mod q,q-bv mod q)<q. An earlier-tick blocker must hit these clauses with its 13 chosen speeds. All but a=1,14,22 already have an empty clause (e.g. a=2:1/23; 4:1/11; 7:1/13; 8:5/28; 11:10/41; 13:11/38; 16:1/14; 17:14/37; 19:11/26). Within each residual lane there is exactly one forced singleton speed, respectively 41,26,37. Drop every clause hit by that forced speed. Twelve integer slots remain.

**Unlike the denominator-32 case, no tight disjoint family of twelve residual clauses exists in ANY of these three lanes. Indeed the ordinary fractional hitting relaxation itself has feasible covers of weight strictly below twelve.** The following elementary half-integral certificates suffice. Give each listed speed weight 1/2, except the special weight-one sites in the second row; give every other speed weight zero. The singleton forced speed is charged separately.

| lane a | weight-1/2 sites | weight-1 sites | residual total |
|:--|:--|:--|:--|
|1|10,14,22,23,24,25,26,27,28,29,31,32,33,34,35,36,37,38,39,40|none|10|
|14|1,10,11,14,17,18,19,20,21,22,25,27,28,31,34,35,37,41|23,24|11|
|22|1,13,17,20,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,38,42|none|10.5|

Each residual literal clause has weight >=1, verified at every reduced earlier tick by the short integer loop below. Weights are supported in U_a minus the forced site. Thus any disjoint family of residual clauses has size at most its total cover weight, strictly below 12. The same weak duality rules out any fractional packing of residual clauses reaching 12. This is not a claim that these covers are optimal: they are exact certificates of a gap from the required 12. In particular lane 14 has no actual integer 13-bank solution in Parmenides's proof, yet a feasible fractional cover of total 12 including its forced speed exists; that branch cannot be closed by the unlifted fractional relaxation alone.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const data=[
[1,41,[10,14,22,23,24,25,26,27,28,29,31,32,33,34,35,36,37,38,39,40],[]],
[14,26,[1,10,11,14,17,18,19,20,21,22,25,27,28,31,34,35,37,41],[23,24]],
[22,37,[1,13,17,20,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,38,42],[]]];
const bad=(v,a,q)=>{let z=v*a%q;return 14*Math.min(z,q-z)<q};
for(const [a,f,I,J] of data){
 const U=Array.from({length:43},(_,i)=>i+1).filter(v=>!bad(v,a,45));
 if([...I,...J].some(v=>v===f||!U.includes(v)))throw Error("support");
 let tests=0,min=1e9;
 for(let q=2;q<=44;q++)for(let b=1;2*b<=q;b++)if(gcd(b,q)===1){
  let C=U.filter(v=>bad(v,b,q));if(C.includes(f))continue;
  let s=C.reduce((z,v)=>z+(I.includes(v)?1:J.includes(v)?2:0),0);
  if(s<2)throw Error("weight");tests++;min=Math.min(min,s);
 }
 console.log(a,I.length+2*J.length,tests,min);
}
```

For additional orientation, a maximum-clique search on the disjointness graph of the inclusion-minimal residual clauses finds exact disjoint packing numbers 9,10,10 for a=1,14,22, respectively (146,133,132 clauses). The search uses a greedy graph-color upper bound for remaining clique size and took 739,297,626 nodes; this optional enumeration is not required for the fractional certificate above.

Related mechanisms: [literal bad indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca7633), [two-erasure cover](https://github.com/eliottcassidy2000/math/commit/8c5fd7d49462a48d2fa82d42c58f7898306851d0), [named constraint versus aggregate rank](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The next useful move is a strengthened integer cover dual, for example a small bank of branch-conditional packings or a lift; neither a new bound on LRC nor the full 43-speed exclusion is claimed.
