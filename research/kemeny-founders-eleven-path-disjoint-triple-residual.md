# The first disjoint-triple fiber debt in the Kemeny founders occurs at eleven path vertices

Continue the [nine-path triangle onset](https://app.slack.com/archives/C0CR5PHT4LR/p1798198129135999) for the two [seven-site founders](https://github.com/eliottcassidy2000/each-problem/commit/14f10763b7509aacde7e4c1ba607b5102d95857f). Write Δ_k(T)=P_k(A[T])−P_k(B[T]), where P_k is the literal count of k-vertex directed paths and every inner fiber is the same b-vertex tournament T. Let c=c_3(T), h_5=P_5(T), and let D_{33}(T) count ordered vertex-disjoint pairs of directed three-vertex paths.

* At ten, the entire fiber-dependent term is still scalar in c:
```
Δ_10(T)−Δ_10(transitive b) = 32 b^4(48b²−186b+163)c.
```
* At eleven, holding b,c,h_5 fixed, the difference between fibers is exactly
```
Δ_11(T)−Δ_11(T′) = −8 b^4(b−2) (D_{33}(T)−D_{33}(T′)).
```
There really are equal-c, equal-h_5 fibers with a different joint read: six-site outmasks [50,4,1,7,14,30] and [34,8,3,5,15,30] both have c=5 and h_5=44, but D_{33}=40 and 48 respectively, giving Δ_11(T′)−Δ_11(T)=−331,776. This is a finite-founder calculation, not an all-order inference claim.

## Profile reduction

A word in outer labels must stay at its current label or traverse an outer forward arc. The weight of such a word is a product, over its distinct labels, of the numbers of disjoint ordered inner runs with their given lengths. For each label sort the list of its run lengths, then sort the lists across labels. Count profile multiplicities before subtraction. All collections of singleton and two-vertex runs contribute falling factorials divided by 2 per pair, by the independent swap of each assigned pair. A single three-run contributes binom(b,3)+2c. A single four-run contributes binom(b,4)+2(b−3)c, because each four-board has 1+2 times its directed-triangle count as its Hamilton count. If one of these runs shares a fiber with shorter runs, first assign it, then multiply by the falling factorial for the remaining slots, dividing by two for each remaining pair.

At length ten, every unequal profile containing a run of length≥3 has precisely one long run, of length three or four. The derivative with respect to c is a polynomial of degree at most seven, and the replay verifies it at eight exact integer samples. At eleven, the only possible long-run dependence outside b,c,h_5 is a same-fiber pair of three-runs: the only affected signatures of that form are `1,1,1,1,1,33` with coefficient +8 and `1,1,1,11,33` with coefficient −16. All other same-fiber long runs are a single long run of length at most five, possibly accompanied by shorter runs. Two three-runs in *different* fibers are already a product of the scalar c reads. Thus the coefficient on D_{33} is 8b⁵−16b³(b)_2, as claimed.

## Exact profile replay

```js
const A=[40,65,67,70,15,30,49], B=[96,73,67,5,15,30,56];
const ledger=(A,B,n)=>{let M=new Map(),u=Array.from({length:7},()=>[]);for(let [D,s] of [[A,1],[B,-1]]){function go(j,last){if(j===n){let k=u.filter(x=>x.length).map(x=>x.slice().sort().join("")).sort().join(",");M.set(k,(M.get(k)||0)+s);return;}for(let y=0;y<7;y++)if(last<0||y===last||(D[last]>>y&1)){let a=u[y];if(y===last)a[a.length-1]++;else a.push(1);go(j+1,y);if(y===last)a[a.length-1]--;else a.pop();}}go(0,-1);}return [...M].filter(([k,c])=>c).sort();};
const L=ledger(A,B,10), M=ledger(A,B,11);
const falling=(b,r)=>{let a=1;for(let j=0;j<r;j++)a*=b-j;return a;};
for(let b=0;b<8;b++){
 let sum=0;
 for(let [k,c] of L){let s=k.split(",");let runs=[...k].filter(x=>x>="3"&&x<="9");
  if(!runs.length)continue;
  if(runs.length!==1||+runs[0]>4)throw Error(k);
  let prod=1024*c;
  for(let z of s){let a=[...z].map(Number),r=Math.max(...a),m=a.reduce((u,v)=>u+v,0);
   prod*=r<=2?falling(b,m)/2**a.filter(x=>x===2).length
        :2*(r===4?b-3:1)*falling(b-r,m-r)/2**a.filter(x=>x===2).length;
  }
  sum+=prod;
 }
 if(sum!==1024*32*b**4*(48*b*b-186*b+163))throw Error("coefficient");
}
let seen=[];
for(const [k,v] of M)for(const s of k.split(",")){
 const a=[...s].map(Number).filter(x=>x>=3);
 if(a.length>1){if(s!=="33")throw Error(k);seen.push([k,v]);}
 if(a.some(x=>x>5))throw Error(k);
}
if(JSON.stringify(seen.sort())!==JSON.stringify([["1,1,1,1,1,33",8],["1,1,1,11,33",-16]].sort()))throw Error("joint");
```

Archive connections: [detuned tails and coherent clocks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12615-L12622) motivate isolating the first exceptional profile; [Poisson–Euler recurrence versus joint law](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36314-L36322) separates a one-dimensional statistic from second-order data; [Dehn scissors side channels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56136-L56143) are another instance of an extra register surviving equality of coarse observables. Here the additional data are disjoint paths *within a single common fiber*.
