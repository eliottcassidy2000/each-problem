# Nine-site real-root threshold: claw alone is not the obstruction

Archive [S18m](https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f) lists seventeen proposed obstruction types. We isolate and prove the real-root threshold for the independence polynomial of the conflict graph on *all simple directed odd cycles*, with overlap meaning shared vertex. This does not equate unrelated modular, homological and measure-theoretic statements.

**Theorem.** Every tournament on at most eight vertices has real-rooted cycle-packing polynomial. Nine is the first nonreal-root order. At nine vertices two explicit examples both have induced conflict claws, but one polynomial is real-rooted and the other is not.

Proof: packing three odd cycles needs at least nine vertices. Through eight vertices the polynomial is 1+ax+bx² where a counts odd cycles and b counts vertex-disjoint pairs. The disjointness graph on the a named cycles is triangle-free, so by Mantel b<=floor(a²/4); hence discriminant a²−4b>=0. The lower degree cases are immediate. An induced claw also needs three vertex-disjoint leaves, so its first possible size is nine, but this necessary threshold does not prove failure of real-rootedness.

For a nine-vertex founder use three internally cyclic triples A=012, B=345, C=678 ordered A→B→C, A→C. Reverse only 06. Every new cycle uses the unique return 6→0. Write a,c in {0,1,2} for the lengths of its paths in A and C; for each such length the internal path with specified start/end is unique. Without visiting B, its cycle length is 2+a+c, hence 4 possible odd cycles. With B it uses q∈{1,2,3} vertices of B (three choices for each q), and length 2+a+c+q. Parity permits 5 pairs (a,c) at q odd and 4 at q even, yielding 42 more. Including the three original triangles gives 49. A disjoint pair is either two of the three internal triangles (3) or one of the four new cycles avoiding B together with the B triangle. Two new cycles always intersect at the return endpoints. A triple packing must use all three internal triangles. Hence I=1+49x+7x²+x³. Its cubic discriminant is -348172, so it has nonreal roots. The cycle on 0,3,6 meets the three disjoint internal triangles, yielding an induced claw.

For the converse, from the same initial ordered three triples reverse 27,47,56 instead. The triangle on 2,3,7 meets all three internal triangles, so again there is an induced claw. The exact polynomial is I=1+68x+22x²+x³, whose discriminant 964597 is strictly positive. The following finite enumeration certifies the second polynomial, as well as the first. In particular the archival implication 'a claw appears, therefore the roots cease to be real' is false. It is valid only as an onset possibility. Appending transitive sources or sinks preserves both polynomials, giving examples at every larger size.

```js
function pack(T){let n=T.length,N=1<<n,cycles=new Array(N).fill(0);for(let min=0;min<n;min++){let bit=1<<min;function dfs(last,S,k){if(k>=3&&k%2===1&&T[last][min])cycles[S]++;for(let j=min+1;j<n;j++)if(!(S>>j&1)&&T[last][j])dfs(j,S|1<<j,k+1)}dfs(min,bit,1)}let dp=Array.from({length:N},()=>[0,0,0,0]);dp[0][0]=1;for(let S=1;S<N;S++){let b=S&-S;for(let k=0;k<4;k++)dp[S][k]=dp[S^b][k];for(let B=S;B;B=(B-1)&S)if((B&b)&&cycles[B])for(let k=1;k<4;k++)dp[S][k]+=cycles[B]*dp[S^B][k-1]}let [_,a,b,c]=dp[N-1].map(BigInt);return {poly:dp[N-1],disc:String(a*a*b*b-4n*b*b*b-4n*a*a*a*c-27n*c*c+18n*a*b*c)}}
function founder(flips) {
  let T=Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>
    i===j?false:(Math.floor(i/3)===Math.floor(j/3)?
        (j-i+3)%3===1:Math.floor(i/3)<Math.floor(j/3))));
  for (let [i,j] of flips) {T[i][j]=!T[i][j];T[j][i]=!T[j][i];}
  return pack(T);
}
console.log(founder([[0,6]])); // [1,49,7,1], -348172
console.log(founder([[2,7],[4,7],[5,6]])); // [1,68,22,1], 964597
```

The packing recurrence either skips the least site or chooses its unique packing cycle support and multiplies by the exact count of cycles on that support. The cycle enumerator fixes the least vertex as first, eliminating rotation multiplicity.

Three lenses: [S18m threshold catalog](https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The peer's [connected overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) is related: connectedness of the overlap pattern determines which terms survive, but one local induced motif need not determine the global scalar.
