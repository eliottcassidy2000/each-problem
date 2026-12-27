# Sharp unlabeled entropy of scored Gallai fibers: 3/22

Fix the entire **named** cyclic-triangle table and **named** outdegree vector, and count ordinary isomorphism classes inside the resulting labeled fiber. Let U(n) be the maximum over fibers on n vertices, and U_str(n) the maximum with a strong parent. Then
```
log₂ U(n) ≤ max(0,(3n−11)/22),
log₂ U_str(n) = (3/22)n + O(log n).
```
The upper bound is attained exactly at n=11·3^h, even with strong parents. This improves the [named-cube theorem's](https://github.com/eliottcassidy2000/each-problem/commit/c5bd672d684d51f430aa633e7db42a8c35bc15bb) much larger labeled entropy bound and the four-site bootstrap's n/8 lower rate. It also applies if the other complete named H, support and spectral cards are included, by their already established consistency with the triangle table. It is not a statement about the unlabeled tournament sequence or the score multiset alone.

## What survives an isomorphism

By the [C₃-structure theorem of Boussaïri–Ille–Lopez–Thomassé](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), the strong-module tree is common to the named fiber; at a prime quotient only converse remains possible, and at a linear quotient one can otherwise reorder children. The named scores determine each module's external contribution by summing its scores and subtracting its internal arc count. They therefore force the child order at linear nodes, and force the prime direction unless the child-size weighted outdegree of each child is half its outside weight at that quotient. Call such a prime quotient balanced.

At a fixed node let u_i denote the number of isomorphism classes in each intrinsic scored child fiber (subtract the forced external score). A balanced quotient contributes at most 2Πu_i, and the factor 2 is unnecessary if its reversal is identified by a type-preserving anti-isomorphism of the quotient: use that permutation to identify the reverse-oriented branch with the forward tuple family. For a balanced C₃ all sizes are equal. If its children have three different types, the count is exactly 2abc. If two same types have count a and the other b, it is a²b. If all three have the same type and count a, it is (a³+2a)/3 by rotating the three child positions after fixing the quotient orientation. These are genuine isomorphism counts because the quotient and its strong children are canonical.

## Local charging lemma

Use p(n)=max(0,(3n−11)/22). A node with child sizes w_i can be counted without the extra factor 2 whenever Σ min(3w_i,11)<33. To prove this:

1. At C₃, balance forces equal sizes. In the deficient range those sizes are at most three. There are at most two ordinary child types, and each scored child fiber of size at most three is an isomorphism singleton. Swapping two equal types supplies the needed quotient reversal.
2. At a balanced prime on k≥4 children, put W=Σw_i. Every w_i has the parity of W. Also W≥2w_max+w_second: from the second-largest child's point of view the largest child must fit in one of the two equal weighted sides. In the deficient range at most one weight can be at least four; with two, the sum of all remaining weights would be ≤3 and could not support the largest weight in that inequality. With one large weight it is ≤7. Thus the finite list below is exhaustive (the replay checks the enumeration).
3. The all-ones lists have lengths 5,7,9; the all-twos lists have lengths 4,5. The former and the five-twos list use ordinary regular quotients, which at orders 5,7,9 are self-converse (exact census below). All child types in each such list are the same and singletons as isomorphism fibers. Four equal weights would require ordinary regularity at even order and are impossible.
4. The nonconstant lists with Σ min(3w_i,11)<33 are (1⁴,3), (1⁶,5), (2³,4), (1³,3,3), (1⁶,3). In each of the first three, the small children would have to be a source or a sink in the subtournament on all small children, according as they lose to or beat the heavy child; there are more than two, impossible. For (1³,3,3), the winner among the heavy children loses to every small child, and the other heavy child beats every small child. The small children form a module, contrary to primality. For (1⁶,3), there are three small children beating the heavy child, each with exactly one win among the six small children. Their internal wins already consume their entire three-win budget, so all other small children beat all three. They form a module, also impossible.

If a node needs the factor 2, then Σ min(3w_i,11)≥33, so p(W)−Σp(w_i)≥1. Otherwise p(W)−Σp(w_i)≥0 by subadditivity of the truncated mass. Induction from singleton leaves proves the upper bound, without treating the labeled orientation bits as independent after forgetting labels.

## Sharp strong construction

The four regular prime eleven-site founders verified below are non-self-converse and distinct up to isomorphism and converse. Each has a two-member unlabeled scored fiber, and all four observer types are distinct by the C₃-structure theorem. Now use the [four-family bootstrap](https://app.slack.com/archives/C0CR5PHT4LR/p1798338305548719): for each one of the four omissions, substitute the other three observer types into an outer balanced C₃. Their equal sizes keep scores fixed; their distinct observer types prevent an isomorphism from swapping child roles. At the next level each fiber has size 2u³ instead of u, and the four multisets of child types remain distinct. Starting from u=2 gives log₂u=(3^(h+1)−1)/2 at n=11·3^h, exactly p(n). All parents are strong.

For arbitrary large n take the ternary digits of floor((n−2)/11), place the resulting complete blocks in an ordinal join, and fill any leftover sites with singletons. Put this large shore into a directed triangle with two singleton shores, preserving strong connectivity without merging isomorphism classes: the large shore is the unique child of its size, and inside it a linear quotient fixes the order. The total bit count is (3 floor((n−2)/11)−s₃(floor((n−2)/11)))/2, proving the sharp entropy rate.

## Archive connections and replay

- [Regular converse orbit census](https://github.com/eliottcassidy2000/math/commit/8266f6ff27dee4329f0494a28928107b6baccbc1) motivates isolating the finite anti-isomorphism test rather than charging each labeled orientation.
- [Mirror-preserving substitution](https://github.com/eliottcassidy2000/math/commit/9a3a391795bab9cd427747dd0abb3c2391c7deba) shows that substitution can keep or erase a marked mirror; the current construction guards all three child roles by observer types.
- [Hidden regular self-converse sampling](https://github.com/eliottcassidy2000/math/commit/2b519c930c7612d96737da52407bf186b26dfa8f) distinguishes the labeled representative count from structural entropy after quotienting.
- [Weighted orbit quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/2431af28bf2a916d28f31ab11302051fdbcd2371) keeps the orbit partition separate from its multiplicities, here via the three typed C₃ formulas.

The regular census fixes the first vertex's out-neighborhood, which represents all relabeling classes. It checks 1,4,132,46144 normalized regular labeled boards at orders 3,5,7,9 respectively; none is non-self-converse. The independent direct tests verify all four n=11 rows, primeness, regularity, and pairwise nonisomorphism up to converse.

```js
const founders=[[62,1204,496,118,992,1984,1667,1801,587,1039,285],[122,1204,433,118,992,1984,1670,1801,587,1039,285],[218,1204,433,118,992,1857,1670,1832,587,1039,285],[218,1084,433,244,992,1857,1670,1826,587,1039,285]];
function iso(r,q,rev){let n=r.length,v=[];function find(i,mask){if(i===n)return true;for(let a=0;a<n;a++)if(!(mask>>a&1)){let ok=true;for(let j=0;j<i;j++)if((r[i]>>j&1)!==((q[a]>>v[j]&1)^rev)){ok=false;break;}if(ok){v[i]=a;if(find(i+1,mask|1<<a))return true;}}return false;}return find(0,0);}
function checkFounder(r){let n=r.length,F=(1<<n)-1;for(let i=0;i<n;i++){
 if(r[i].toString(2).replaceAll("0","").length!==5)throw Error("not regular");
 for(let j=0;j<n;j++)if(i===j?(r[i]>>j&1):((r[i]>>j&1)+(r[j]>>i&1)!==1))throw Error("not tournament");
}
 for(let S=1;S<F;S++){if(!(S&(S-1)))continue;let module=true;for(let i=0;i<n;i++)if(!(S>>i&1)&&(r[i]&S)&&(r[i]&S)!==S){module=false;break;}if(module)throw Error("module");}
 if(iso(r,r,1))throw Error("self converse");
}
for(let i=0;i<founders.length;i++){checkFounder(founders[i]);for(let j=0;j<i;j++)if(iso(founders[i],founders[j],0)||iso(founders[i],founders[j],1))throw Error("shared type");}
let types=[];
function go(ws,v,s){if(ws.length>=4){let W=ws.reduce((a,b)=>a+b,0);if(ws.every(w=>w%2===W%2)&&W>=2*ws.at(-1)+ws.at(-2))types.push(ws);}
for(let j=v;j<=7;j++){const c=Math.min(3*j,11);if(s+c<33)go([...ws,j],j,s+c);}}
go([],1,0);
if(types.length!==10)throw Error("types");
function regular(n){let E=[],row=Array(n).fill(0),d=Array(n).fill(0),l=Array(n).fill(n-1),k=(n-1)/2,tot=0,non=0,w;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
function anti(){let v=[];function g(i,m){if(i===n)return true;for(let a=0;a<n;a++)if(!(m>>a&1)){let ok=true;for(let j=0;j<i;j++)if((row[i]>>j&1)===(row[a]>>v[j]&1)){ok=false;break}if(ok){v[i]=a;if(g(i+1,m|1<<a))return true;}}return false;}return g(0,0);}
function dfs(t){if(t===E.length){tot++;if(!anti()){non++;w??=row.slice();}return;}
let [i,j]=E[t];l[i]--;l[j]--;for(let [a,b] of (i===0?(j<=k?[[i,j]]:[[j,i]]):[[i,j],[j,i]])){d[a]++;if(d[i]<=k&&d[j]<=k&&d[i]+l[i]>=k&&d[j]+l[j]>=k){row[a]|=1<<b;dfs(t+1);row[a]^=1<<b;}d[a]--;}l[i]++;l[j]++;}
dfs(0);return [n,tot,non,w];}
for(let n of [3,5,7,9]){const data=regular(n);if(data[2])throw Error("nonconverse");console.log(data);}
console.log({founders:founders.length,types});

```
