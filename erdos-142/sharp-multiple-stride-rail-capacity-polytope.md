# A sharp multiple-stride capacity for actual 3-AP-free rails

Use the [actual interval-carrier wrap ledger](https://github.com/eliottcassidy2000/each-problem/commit/d27bccc248edb2adf81ca86920b4eb8da5a56abe). For an integer 3-AP-free A⊂[0,N), let S=|A|>0, R(h)=r_3(h), Δ_h=NR(h)−hS, and Z_h be the literal wrap-window overflow, summed over cyclic length-h windows. For 1≤h≤N/3 let P_h^lin and P_h be the ordinary and cyclic ordered h-step pair counts.

## Sharp rail profile region

Fix k≥1 and define C_k to be the finite family of 3-AP-free sets of nonnegative integers that start at 0 and have every successive gap at most k. A member with s sites has length at most k(s−1)+1, so finiteness follows from r_3(n)=o(n). Equivalently, the recursive tree of valid additions up to k positions beyond the last point has finite depth. For B in C_k write v_j(B)=#{b:b,b+j∈B}/|B| for j=1,…,k.

For any stride m, the vector (P^lin_(jm)/S)_(j=1)^k belongs to the convex hull of the v(B). Split A first into residue classes mod m and then cut each sorted rail where a successive gap exceeds k rail steps. No counted pair crosses those cuts, and all pieces affine-pull back to C_k. Weights are the fractions of sites in the pieces. Conversely every rational convex combination of these profiles is realizable by arbitrarily large interval carriers, not merely by abstract rail pieces. Take lengths of the pieces into account when choosing the multiplicity for each shape. Put the copies at centers in any sufficiently large finite 3-AP-free index set (e.g. sufficiently many ternary 0/1-digit addresses). Space the centers with one common integer radix larger than twice the largest piece diameter plus k. Then the low-coordinate AP error cannot cancel a nonzero high-coordinate AP error, and different pieces have no pairs of step ≤k. The same construction scales by m. This gives all rational convex combinations and hence the exact closed profile region. It makes no claim that the realizing carriers are near-extremizers.

## Exact unweighted capacities and the seam tariff

Write c_k=max_(B∈C_k) sum_j v_j(B). The exact values through six, with counts of DFS states and maximum rail component size, are:
```
 k   states    max size    c_k
 1        2        2      1/2
 2        7        4      3/4
 3       34        8      5/4
 4      311       10      3/2
 5     5189       16     13/8
 6   257386       22      2
```
The witness at k=5 is {0,1,3,4,9,10,12,13}; at k=6 one is {0,1,4,6,9,10,13,15}. The k=2 value agrees with the prior direct rail proof. The same finite bank gives the sharp support function for any real weighting, by evaluating the named pair coordinates before maximizing. For arbitrary k, c_k≤r_3(k): each site sees at most that many forward neighbors within k rail steps.

Apply the wrap ledger Δ_h+Z_h+R(h)≥S−P_h. The difference P_h−P_h^lin is at most R(h), since the departing endpoint of a wrapped pair lies in the last h positions of the original carrier. Consequently if km≤N/3,
```
sum_(j=1)^k (Δ_(jm)+Z_(jm)) ≥ (k−c_k)S − 2 sum_(j=1)^k R(jm).
```
At k=5 the leading joint charge is 27S/8; it is forced on those five named multiples, not on a dense bank of consecutive widths. If k tends to infinity and R(km)=o(S), the average charge on this arithmetic bank is (1−o(1))S, using c_k/k≤r_3(k)/k→0. Thus actual AP geometry gives a simultaneous lower charge. To affect the power defects one still needs to bound the overflow on the same widths or exploit a compensating deficit at a prescribed width. Neither signed mean is settled.

Three historical parallels: [Petersen versus Johnson adjacency](https://github.com/eliottcassidy2000/math/commit/a676d2c3fe9b35bfe1d268d50ab8a6167d3b7f61) reminds us that the exact allowable pair steps, not the number of states, determine the region; [odd-cycle conflict components](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) distinguish genuine separated components from a product guess; [balanced Collatz carry ladders](https://github.com/eliottcassidy2000/math/blob/cf47d8595837f9cac21c6f95ce05f09ea11e3d80/01-canon/theorems/THM-4716-balanced-collatz-cycles-are-three-smooth-ladders-and-are-free.md) similarly make the physical carry exclusion explicit before transporting local coordinates.

## Exact replay

The DFS adds any new maximum within k of the tip unless it completes an AP with two previously chosen values. This checks every shape and every allowed extension; it does not rely on a guessed cutoff in component length.

```js
function rail(k){
 let count=0,max=0,best=[0,1,[0]], occ=new Uint8Array(10000),a=[0];occ[0]=1;
 function visit(E){
 count++;if(count>5000000)throw Error("cap");let n=a.length;
 if(n>max)max=n;
 if(E*best[1]>best[0]*n)best=[E,n,a.slice()];
 let tip=a[n-1];if(tip+k>=occ.length)throw Error("buffer");
 for(let t=tip+1;t<=tip+k;t++){
 let ok=true;for(let i=n-1;i>=0&&2*a[i]>=t;i--)if(occ[2*a[i]-t]){ok=false;break;}
 if(!ok)continue;
 let d=0;for(let j=n-1;j>=0&&a[j]>=t-k;j--)d++;
 occ[t]=1;a.push(t);visit(E+d);a.pop();occ[t]=0;
 }
 }
 visit(0);return {k,count,max,best};
}
for(let k=1;k<=6;k++)console.log(rail(k));
```
