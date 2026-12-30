# Distinct starting integers versus marked reverse crossings: a constant, not a logarithm

In the [marked shell](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32), let Z count eligible (start, total halving time) pairs and I the distinct eligible starts. The [cap multiplicity argument](https://github.com/eliottcassidy2000/each-problem/commit/791fc4158f24f6d9fccffd456ae96471cf3314bd) costs O(log X); [central concentration](https://github.com/eliottcassidy2000/each-problem/commit/70983be610a97f78f9d5937fd02fe58e175d1f12) costs O(sqrt(r)). In fact

    Z ≤ (5.61 + o(1)) |I|

uniformly in r≥1 with halving cap M≤(15/16)log₂ X. The key is a renewal bound on the stack of strict suffix minima, valid after **every** marked prefix, not just a typical one. Consequently any choice of one clock per eligible root costs an absolute constant in the likelihood comparison. This is not a statement that every physical birth arm is eligible.

## Prefix geometry

Take independent gaps k≥1 of mass 2^(−k) in forward order. Put S_0=0 and use increments 7−4k. Write W for the finite first strictly positive crossing words, having all proper prefix sums ≤0 and final sum in {1,2,3}; q is the sum of their probabilities. Call time j a mark when reversing the j gaps gives a concatenation of exactly r words of W. This is an event of a forward prefix; it does not require knowledge of later letters.

List in chronological order those indices i≤j with S_i strictly smaller than every later S value through j, including the terminal j itself. A mark occurs exactly when this list starts at i=0 and has r+1 entries. Indeed the strict ascending records of the reversed walk S_j−S_(j−l) are exactly these indices read backward (omitting the initial record at l=0). Each record increment is 1,2 or 3, so consecutive listed levels differ by at most three. Updating the list at a new step just removes all final levels greater than or equal to the new value and appends it.

## All continuations after one mark

Fix any prefix ending in a mark; write its listed levels as 0=s_0<...<s_r. For any continuation of length k, measure the new walk from zero, and split it at the **last occurrence of its minimum**, at time l with value −H. The prefix of the continuation through l ends at a weak descending record, and the remaining suffix has all nonempty partial sums strictly positive. The empty continuation is included.

If H≥s_r the original index zero is lost, so no new mark is possible. Otherwise the old nonterminal levels retained are precisely those below s_r−H. Define

    d(H)=#{i<r : s_i≥s_r−H}.

The minimum itself is now one listed level (when l=0 this is the old terminal). To get back to exactly r+1 levels, the suffix after that minimum must have exactly d(H) reversed ascending records, including its final reversed step as a record if nonempty. In other words its reverse belongs to W^d(H), with W^0 just the empty word. Its total probability mass over **all** lengths is q^d(H). This uses the prefix-free parsing in the reverse direction only.

The old gaps are ≤3; hence d(H)≥floor(H/3) whenever H<s_r. Put b=17/16. We will show q≤b^(−3), giving

    q^d(H) ≤ b² b^(−H).

Consequently the conditional expectation of the number of marks including the current one, over an infinite fresh continuation, is at most b² times the sum of b^(−H) over all weak descending record prefixes, with each prefix weighted by its probability. Nonnegative sums permit the split by l,H and suffix without any independence assumption on overlapping marked dates.

## The two one-sided bounds

Take a=543/500. Then a^7<2a^4−1, so a^S_j is a nonnegative supermartingale. Stopping at the first strict ascent above zero, truncated at each finite horizon, bounds the stopped mass on successful paths by one. The first gap k=1 has probability 1/2 and gives overshoot 3; every other hit has overshoot ≥1. Therefore

    a³/2 + a(q−1/2) ≤ 1,
    q ≤ 1/a − (a²−1)/2 < b^(−3).

For the second bound, let tau be the first weak descent to ≤0 after time zero. At the last transition, conditional on the previous height and crossing, the excess gap beyond the smallest acceptable gap is geometric J with mass 2^(−j−1), j≥0. The final height is −u−4J for u∈{0,1,2,3}. If tau=1 (probability 1/2), u=1. Otherwise use u≥0. Thus

    E[b^S_tau ; tau finite] ≤ R=(1+b^(−1))/(2(2−b^(−4))).

Weak descending records, including all ties, renew by successive first weak descents; the total weighted mass is at most 1/(1−R), including the empty prefix. This proves the desired uniform continuation bound

    b²/(1−R) = 5.6057900747... < 5.61.

In fact the conditional tail of the number of further marks is exponential: after each marked prefix the probability of ten or more further marks is at most 4.61/10. Restart at the tenth further mark and iterate. This need not give a uniform deterministic bound on multiplicity.

## Transfer to an actual shell

For any cap M on the total halvings, sum the conditional bound over the disjoint cylinders of the **first** mark with total cost ≤M. The expected number Z_* of capped marked dates in the product model is at most 5.61 times the probability I_* of at least one. For actual unit roots x in [X,2X), each prescribed gap list of total K≤M has count (X/3)2^(−K) with additive error at most two by the parity bijection and CRT. This works both for all marks counted with multiplicity and for the disjoint first-mark cylinders counted once. Thus, with e=6·2^M/X<1,

    Z/|I| ≤ 5.61 (1+e)/(1−e)      if I is nonempty.

The same comparison works inside a fixed residue modulo an odd modulus coprime to 6, multiplying e by that modulus. For B bad marked pairs the fraction of eligible roots with even one bad endpoint is ≤5.61(1+e)/(1−e) times B/Z. For an arbitrary subpopulation occupying fraction f of I, divide by f once. In particular, assigning one eligible clock to each distinct root *before* taking the heaviest residue per (terminal,m,K) modulo a number in [K²,3K²) keeps at least 1/(3M²) of eligible roots. The conditional exceptional fraction among these retained roots is at most 16.83 M² (1+e)/(1−e) times B/Z. This is a spacing guarantee for a selected population only.

The language here is REVERSE first strictly positive crossings, not the forward first nonpositive returns of the [7/4 spacing theorem](https://github.com/eliottcassidy2000/each-problem/commit/d983782d39e91f15e04298c05260c3f974a39065). Transferring across those two languages and retaining a prescribed external birth population require additional arguments. This estimate neither assumes nor proves Collatz.

## Exact checks

The following script checks the constants by integer arithmetic and compares the stack test against literal reverse records for 31,579 surviving prefixes at cap 18. Each row's first-hit and all-hit masses are scaled by 2^18.

```js
function replay(){
 const a=543n,h=500n,u=17n,v=16n;
 if(!(a**7n<2n*a**4n*h**3n-h**7n)) throw Error("tilt");
 if(!((2n*h**3n-a*(a*a-h*h))*u**3n<2n*a*h*h*v**3n))throw Error("q");
 const num=(u+v)*u**3n,den=2n*(2n*u**4n-v**4n);
 if(!(100n*u*u*den<561n*v*v*(den-num))) throw Error("renewal");
 const L=18,I=Array(L+1).fill(0),Z=I.slice();let count=0;
 function walk(inc,K,stack,seen){
  let x=stack.at(-1);
  for(let k=1;K+k<=L;k++){
   const y=x+7-4*k,m=K+k;
   if(y<=0)break;
   let next=stack.filter(z=>z<y);next.push(y);
   let word=inc.concat([y-x]),s=0,top=0,r=0,mark=false;
   for(let j=word.length-1;j>=0;j--){
     s+=word[j];if(s>top){top=s;r++;if(j===0)mark=true;}
   }
   if(!mark||r!==next.length-1)throw Error("stack");
   let mass=2**(L-m);Z[r]+=mass;if(!(seen>>r&1))I[r]+=mass;
   count++;walk(word,m,next,seen|(1<<r));
  }
 }
 walk([],0,[0],0);
 for(let i=1;i<=L;i++)if(Z[i]*100>I[i]*561)throw Error("budget");
 return [count,I,Z]
}
console.log(replay())
```

Archive connections: [first-visit suffix tariff](https://github.com/eliottcassidy2000/math/commit/ec3fcd8b9102104c60b45d8c66dc571c3fdbb822) separates a first mark and the unpriced continuation, [moving-root maxima](https://github.com/eliottcassidy2000/math/commit/f59c8d5ca42da1a67146c2af7b27ad8ed107cf58) warn that conditioning on one root can change a bound, and [Hofstadter first visits versus occupancy](https://github.com/eliottcassidy2000/math/commit/fae3961c95321723fec01156f94dbc38bc7bbf86) keeps multiplicity separate. The new uniform renewal bound directly controls the conditional future regardless of the earlier stack.
