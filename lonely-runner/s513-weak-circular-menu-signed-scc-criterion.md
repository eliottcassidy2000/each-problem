# S513: exact tie-compactified circular menu via signed SCCs

Historical source [S513 formalized LRC/A000568 results](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58936-L58943), especially THM-383, canonizes the bounded n=4,5 compactified menu. [S512 transfer](https://github.com/eliottcassidy2000/each-problem/commit/499dd4f0e0b7cc7c5e86c73e23c486e02d4d6bd0) counts the strict menu. This note provides an exact recognition algorithm for the boundary menu on every order, including the archived specified ascending tie path. It yields new finite counts at orders 6 and 7. It is not a proof of unrestricted Lonely Runner.

Let T be a named tournament on 0,...,m−1. A weak circular representation means circle phases, with i→j when clockwise displacement is strictly between 0 and 1/2, reversed when greater than 1/2; at both coincident and antipodal ties use i→j iff i<j. Let T^b denote switching all cross edges of the cut defined by b∈{0,1}^m.

**Theorem.** T has a weak circular representation iff there exists a binary cut b for which each strongly connected component of T^b induces the ascending transitive tournament in T. For an unlabelled isomorphism class (where one may choose its labelling), replace “ascending transitive” by “transitive.” It suffices to try 2^(m−1) cuts because complementary cuts give the same switched tournament.

## Proof

Write each circle phase as y_i+b_i/2 with 0≤y_i<1/2. Partition into blocks of equal y_i, ordered by increasing y. Between blocks the switched tournament T^b has all arcs forward: switching removes the half-turn difference exactly. Inside one block the original T is ascending transitive, since all pairs are either coincident or antipodal. Every SCC of T^b lies in a single block, since arcs between blocks are all forward. Thus the stated condition is necessary.

Conversely the condensation of any tournament into its strongly connected components is a transitive tournament: arcs between two components must all point in one direction, and a directed component-cycle would merge them. Order those components accordingly, choose distinct increasing rational y values in (0,1/2), and assign that y to each component member. Set x_i=y_i+b_i/2. Between distinct components switching gives the prescribed forward orientation, so the reconstructed half-turn orientations agree with T. Within a component all pairs are ties, and the hypothesis gives exactly the fixed ascending tie orientations. This is a representation of T. In the unlabelled case the transitive components of T^b restricted to T can be labeled in their internal transitive order, independently from one another, since no tie comparison crosses components. This proves the two versions.

The criterion is constructive: one cut, its SCC decomposition, and one internal transitive order per component provide an exact witness. Rational phases always give an integer speed row: use a common denominator Q and add distinct integer multiples of Q to speeds if phases coincide; divide the gcd and multiply time to get a primitive row. All moves can be made positive.

## Counting consequences

Using a linear ordering formed by concatenating each component's internal transitive order, a weak class has a description by m binary half-turn bits and a subset of its m−1 block cuts. Complementary bits describe the same orientation, so the number of weak classes is at most 4^(m−1). This is an upper bound on unlabelled classes, not an injective parametrization. The strict subclass is the odd-necklace count, so the menu remains exponentially small even with ties.

Exact census below. The labelled column counts *all* labelled representatives of each admissible **unlabelled** class, not only ones that satisfy a prescribed fixed tie order. The fixed-tie test above is stricter and separately applicable.

| m | all classes (A000568) | compactified classes | labelled representatives |
|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 2 |
| 3 | 2 | 2 | 8 |
| 4 | 4 | 4 | 64 |
| 5 | 12 | 11 | 984 |
| 6 | 56 | 34 | 22080 |
| 7 | 456 | 119 | 571920 |

The unique excluded order-five isomorphism class has minimum orientation mask 40 in the convention bit (i,j), i<j in lexicographic order, equals 1 iff i→j. The counts match the archived menu at orders 4,5, and also show that adding ties does not approach all classes as the order increases.

For n=m+1≥5, every admissible weak moving class has a realization with the observer strictly safe: choose all y values in a sufficiently small interval and shift both half-turn groups by the same c so they lie in (1/n,1−1/n), as in S512. This works with all tie blocks intact, including simultaneous antipodal and coincident phases. Thus the weak source-marked *realizable target across all rows* has exactly the compactified count, not A000568(m). The original abstract source-marked target contains A000568(m), a different object. A prescribed row's reachability remains open.

## Replay

Enumerate all named tournament masks, marking each permutation orbit when its least representative is visited. On that representative try every cut. Warshall reachability gives SCC equivalence, then every triple in a common SCC is tested for a directed triangle in the original T, which is equivalent to the requirement that each such induced tournament be transitive.

```javascript
function perms(a){
 if(!a.length)return [[]];
 let z=[];
 for(let i=0;i<a.length;i++)
 for(let p of perms(a.filter((_,j)=>j!==i)))z.push([a[i],...p]);
 return z;
}
function run(m){
 const p=perms(Array.from({length:m},(_,i)=>i)),
 E=m*(m-1)/2,lim=1<<E,seen=new Uint8Array(lim),
 pairs=[],ix=Array.from({length:m},()=>Array(m).fill(-1));
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  ix[i][j]=ix[j][i]=pairs.length;pairs.push([i,j]);
 }
 const arc=(c,i,j)=>i<j?c>>ix[i][j]&1:1-(c>>ix[i][j]&1);
 const admissible=c=>{
  for(let b=0;b<1<<(m-1);b++){
   let r=Array(m).fill(0);
   for(let i=0;i<m;i++){
    r[i]=1<<i;
    for(let j=0;j<m;j++)
     if(i!==j&&(arc(c,i,j)^((b>>i^b>>j)&1)))r[i]|=1<<j;
   }
   for(let j=0;j<m;j++)for(let i=0;i<m;i++)if(r[i]>>j&1)r[i]|=r[j];
   let good=true;
   for(let i=0;i<m&&good;i++)for(let j=i+1;j<m&&good;j++)
    if((r[i]>>j&1)&&(r[j]>>i&1))
     for(let k=j+1;k<m;k++)
      if((r[i]>>k&1)&&(r[k]>>i&1)&&
         arc(c,i,j)===arc(c,j,k)&&arc(c,j,k)===arc(c,k,i)){
       good=false;break;
      }
   if(good)return true;
  }
  return false;
 };
 let classes=0,yes=0,no=[],sum=0;
 for(let c=0;c<lim;c++)if(!seen[c]){
  classes++;let a=admissible(c);
  if(a)yes++;else no.push(c);
  let orbit=0;
  for(let q of p){
   let c2=0;
   for(let z=0;z<E;z++){
    let [i,j]=pairs[z];c2|=arc(c,q[i],q[j])<<z;
   }
   if(!seen[c2]){seen[c2]=1;orbit++}
  }
  if(a)sum+=orbit;
 }
 return{m,classes,yes,labeled:sum,no:no.slice(0,12)};
}
for(let m=1;m<=7;m++)console.log(run(m));
```

The proof combines [S512's strict odd-necklace quotient](https://github.com/eliottcassidy2000/each-problem/commit/499dd4f0e0b7cc7c5e86c73e23c486e02d4d6bd0), [S511c's equality-wall register](https://github.com/eliottcassidy2000/each-problem/commit/55ffec881461b246418452e1b1e7ad0d7e06c84c), and [S506b's contact components](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe): ties create transitive physical blocks while switching exposes the true component partition. It also complements [the regular completion syndrome](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268), where one local defect has two different named repairs. Here independent internal total orders select the correct labelled lift.
