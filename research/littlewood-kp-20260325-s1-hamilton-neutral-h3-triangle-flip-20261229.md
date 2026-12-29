# kind-pasteur 2026-03-25 S1 — a single score- and Hamilton-neutral triangle reversal changes integral H₃

Source [S1 close](https://github.com/eliottcassidy2000/math/commit/91a8267d136e66b12df8d7130a8419c979b66d0b), [predictor implementation](https://github.com/eliottcassidy2000/math/blob/91a8267d136e66b12df8d7130a8419c979b66d0b/04-computation/beta3_predictor_s1.py), [saved output](https://github.com/eliottcassidy2000/math/blob/91a8267d136e66b12df8d7130a8419c979b66d0b/05-knowledge/results/beta3_predictor_s1.out). The actual program enumerates *distinct-vertex* directed paths and uses floating SVD. The result below does not assert the corresponding statement for standard regular GLMY homology, which permits nonconsecutive repetitions.

## 1. Exact local obstruction to the proposed predictors

Consider the following two labeled tournaments, zero-based vertices, each row in column order 0..6.

    A = [
      0011011,
      1000010,
      0101101,
      0100010,
      1101010,
      0010001,
      0101100
    ]

    B' = [
      0001111,
      1000010,
      1101001,
      0100010,
      0111010,
      0010001,
      0101100
    ]

B' is exactly A with directed triangle 0→2→4→0 reversed. Both are strongly connected; both have the same **named** outdegrees (4,2,4,2,4,2,3), 123 Hamilton paths, 11 directed triangles, 123 allowed three-paths, and a converse-symmetric sorted score sequence (2,2,2,3,4,4,4). Their integral distinct-vertex H₃ groups are respectively 0 and Z. Both H₁,H₂ have rank zero over every field. Thus these proposed scalar observers, even with named scores and strong connectivity, do not identify the homology jump.

This local move removes the unique nontrivial proper module {2,6} of A; B' is prime. The cyclic 5-count (19 vs 25) and vertex-deleted Hamilton-path count multisets differ. This does not disprove a predictor supplied with those extra observations.

For a directly reproducible integral certificate we use another labeling B of B':

    B = [
      0001110,
      1000001,
      1101010,
      0100100,
      0110000,
      0101101,
      1011100
    ]

The permutation p=(2,4,6,3,5,1,0), with B'_{ij}=B_{p_i p_j}, gives the displayed triangle reversal. The named score equality follows by inspection of the flip. The two named Hamilton counts can be computed by the usual endpoint subset recurrence initialized with singletons.

## 2. Raw-rank certificate and integrality

Let A_p be the free module on directed p-paths with distinct vertices. D_p is the ordinary alternating deletion map from A_p into the full module of distinct-vertex length-p tuples, including forbidden faces. Q_p is D_p restricted to forbidden target rows. Then Ω_p=ker Q_p. Cycles in Ω_p are exactly ker D_p, and the boundaries from Ω_{p+1} are exactly im D_{p+1} intersected with A_p, the allowed target-coordinate module. Over any field the latter has rank rank D_{p+1}−rank Q_{p+1}, by restricting the projection from the image to forbidden coordinates. Consequently

    β_p = dim A_p − rank D_p − rank D_{p+1} + rank Q_{p+1}.

The exact rank receipts are

    board   a3   rank D3   rank D4   rank Q4   β3
    A       123     92        170       139     0
    B       123    104        194       176     1

Every pivot in each of these matrices is ±1 under sparse column elimination, using the original row insertion order in the replay below; a second independent implementation ordered rows lexicographically and also obtained exclusively unit pivots. Thus these ranks hold over every field. In particular im D4 is saturated in its full integer target lattice: eliminating using unit pivots is integral, and the independent pivot columns can be extended to a basis by nonpivot coordinate vectors. Intersecting a saturated sublattice with any coordinate sublattice preserves saturation in that sublattice, and its intersection with the integer cycle lattice is itself (the alternating boundary squares to zero). Hence the homology quotient ker D3/(im D4∩A3) is torsionfree. The ranks above now prove the asserted integral groups, not merely rational Betti numbers.

The rank receipts for p=1 and 2 in the same order (a_p,rank D_p,rank D_{p+1},rank Q_{p+1}) are A=(21,6,32,17), (57,32,92,67); B=(21,6,35,20), (57,35,104,82). Again all pivots are units.

Among A's eleven directed triples, exactly 013, 024, 156 preserve H=123 under reversal. Flip 013 has the original rank receipt, and flip 156 is another labeling of B using p=(6,1,2,3,5,4,0); thus two of the three Hamilton-neutral reversals create integral H₃=Z, while one does not. The other eight Hamilton counts by triple are 012:109, 016:109, 046:117, 125:117, 235:127, 245:117, 356:129, 456:115. No claim about all seven-vertex tournaments or minimal order is made.

## 3. Reproducible exact computational certificate

The code below uses BigInt for unit column reduction; failing any unit pivot is an error, not a floating or modular guess. It checks the original labels A,B (rather than moving the row order after the flip).

```js
const A=["0011011","1000010","0101101","0100010","1101010","0010001","0101100"].map(s=>[...s].map(Number));
const B=["0001110","1000001","1101010","0100100","0110000","0101101","1011100"].map(s=>[...s].map(Number));
function paths(A,p){
  let out=[]; function go(s,mask){
    if(s.length===p+1){out.push(s);return}
    for(let j=0;j<A.length;j++)if(!(mask>>j&1)&&(!s.length||A[s.at(-1)][j]))go([...s,j],mask|1<<j);
  }go([],0);return out;
}
function columns(A,p,forbidden=false){
  let rows=new Map(),out=[];
  for(let w of paths(A,p)){
    let col=new Map();
    for(let k=0;k<w.length;k++){
      let v=w.filter((_,j)=>k!==j);
      if(forbidden&&v.every((x,j)=>!j||A[v[j-1]][x]))continue;
      let key=v.join(","); if(!rows.has(key))rows.set(key,rows.size);
      col.set(rows.get(key),k%2?-1n:1n);
    }out.push(col);
  } return out;
}
function unitrank(cols){
  let piv=new Map();
  for(let col of cols){
    let x=new Map(col);
    while(x.size){
      let i=Math.min(...x.keys()),a=x.get(i),r=piv.get(i);
      if(!r){
        if(a!==1n&&a!==-1n)throw Error("nonunit pivot");
        for(let [j,b] of x)x.set(j,a*b);
        piv.set(i,x);break;
      }
      for(let [j,b] of r){let v=(x.get(j)||0n)-a*b;if(v)x.set(j,v);else x.delete(j);}
    }
  }return piv.size;
}
for(let T of [A,B]){
  let p=[1,2,3].map(d=>[paths(T,d).length,unitrank(columns(T,d)),unitrank(columns(T,d+1)),unitrank(columns(T,d+1,true))]);
  console.log(p,paths(T,6).length);
}
```

For validating the graph properties, strong connectivity is a reachability search from each vertex, and primality is an exhaustive test of all proper vertex subsets of size at least 2, rejecting if every outside vertex has uniform orientation to the subset. These are only 119 subsets at n=7. The relabelings can be checked entrywise.

## 4. What the statistical archive measured

Although the commit headline cites 500 samples at n=8, this pinned source and output actually contain 300 samples at n=7 with 14 positives for β3. Its SC score is the symmetry condition s_i+s_{n−1−i}=n−1 on the sorted sequence: it is neither a connectivity test nor an assertion of self-converse isomorphism. It had 10/14 symmetric-score positives and 127/286 symmetric-score zeros. Moreover score variance and directed triangle count are not independent predictors: each transitive triple has a unique source, so c3=binom(n,3)−Σ_i binom(D_i,2)=n(n²−1)/24−(n/2)Var(D). This explains the exact opposite t-statistics for these two features in the saved output. The archived SVD observations do not prove the seesaw, nor decide the separate standard-path question.

Three archival lenses: [S338 score entropy](https://github.com/eliottcassidy2000/each-problem/commit/90dfd8316277a71ff7529ea8b4221850452ce8b2) warns that even the named score vector loses almost all uniform input information; [Hamilton-neutral perfection flip](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) separates a different named obstruction from Hamilton count; [raw-rank inclusion](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) shows why the literal boundary lattice matters. The next question is whether the same kind of local flip can preserve the *complete* spectrum or deletion deck while changing integral H₃. The two examples here do not assert this.

Independent review PASS: separate BigInt lexicographic elimination, both relabelings, primality census and the saturated-image argument. Root also executed the embedded BigInt replay with the displayed receipts.
