# Corpus31: fixed Hamilton-height fibers are eventual polynomials; exact 63 and self-converse sevenfold ladder

Source: user-supplied convo.md passage31 lines14040–14608 (Paley7 H=189, excluded 7 and21, attained63, source/sink mixed difference and Burnside). This turns the arithmetic 7→21→63 threshold into an exact all-order class-count law rather than a numerical analogy.

## Hamilton-height generating functions

Let t_(n,h) be the number of unlabelled tournament classes on n vertices with exactly h directed Hamilton paths; set h=1 for the empty tournament. Let s_h(x)=sum x^|S| over nontrivial strongly connected tournament classes S with H(S)=h. These are finite polynomials: any strong tournament on m≥3 vertices has a Hamilton cycle, whose m rotations give m distinct Hamilton paths, hence m≤h. More strongly, the published [Busch 2006, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) proves h≥5^((m−1)/3); the exact minimum at m≡0,1,2 mod3 is respectively 3·5^((m−3)/3), 5^((m−1)/3), 9·5^((m−5)/3). Thus every s_h has degree at most 1+3log_5 h. All nontrivial strong H are odd and ≥3.

A tournament has a unique totally ordered strong-component sequence, with all cross edges oriented forward. Every Hamilton path concatenates Hamilton paths in these components in their order. Singleton components have H=1; k nontrivial strong components can have arbitrary singleton chains in k+1 gaps. Therefore
T_h(x):=sum_n t_(n,h)x^n =
δ_(h,1)/(1−x) + sum_(k≥1) sum_(h_1...h_k=h,h_i≥3 odd) [prod_i s_(h_i)(x)]/(1−x)^(k+1).
This is a finite sum for each h. Coefficients are explicit sums of binom(n−r+k,k) over ordered strong tuples of total size r, once n≥r. Because r≤sum h_i≤h, for n≥h the coefficient agrees with a polynomial of degree exactly max k over realizable ordered products, with leading coefficient the number of ordered tuples at maximal k divided by k!. If no tuple exists, the entire fiber vanishes. In particular all fixed-height enumeration reduces to bounded strong components, not unbounded ad hoc padding.

For h=3^k, the degree is k and the leading coefficient 1/k! (unique strong H3 is directed triangle by order bound). For h prime, or h=7p with p an odd prime when attained, the polynomial is linear, because 7 itself cannot be a component. Here the 7 and21 impossibility is also verified below, rather than assumed as Chan–Pak.

For h=7·3^k, k≥2, the seven-containing factor requires at least two factors of3 because H7 and H21 are impossible. The maximum number of nontrivial components is therefore k−1, attained by one strong H63 and k−2 directed triangles. The leading coefficient is s_63(1)/(k−2)!, and we now compute it exactly.

## Exhaustive exact 63 fiber

Busch's exact series minimum strong counts at n3..9 is 3,5,9,15,25,45,75; afterwards it increases. Thus H7 strong can occur at most at n4, H21 strong at most n6, H63 strong at most n8. We independently enumerated all unlabelled tournaments through n8 by orderly vertex extension. Counts n1..8: 1,1,2,4,12,56,456,6880; H7,H21 absent, H63 absent through n7 and present in exactly two n8 classes, both strong. Under canonical bit encoding with vertices first sorted by ascending outdegree, then minimize the integer mask across permutations within equal-score blocks (positions i<j in lexicographic order, least significant bit first indicates i→j), their masks are 2359556 and3145732. These two classes are converses, neither self-converse. Their sorted score lists distinguish them, respectively [1,2,2,3,3,5,6,6] and [1,1,2,4,4,5,5,6].

Since a product decomposition of 7 or21 would require 7 as a factor or one strong full-height component, global absence follows. For 63, all nontrivial factorizations require 7 or21, so a tournament of that height has exactly one such strong 8-vertex component. Therefore

**T_63(x)=2x^8/(1−x)^2; t_(n,63)=2 max(0,n−7). No self-converse tournament has H=63 at ANY order.**

For the full sevenfold ternary ladder:
- h=7,21: no tournaments.
- h=7·3^k, k≥2: eventual polynomial degree exactly k−1 and **leading coefficient 2/(k−2)!**.
This is an unconditional sharp fixed-height result, not full Chan–Pak.

### Reproducible exact census code (JavaScript)

```js
function canon(rows,n){
 let scores=rows.map(x=>{let c=0;for(let z=x;z;z&=z-1)c++;return c});
 let groups=[];for(let d=0;d<n;d++){let g=Array.from({length:n},(_,i)=>i).filter(i=>scores[i]===d);if(g.length)groups.push(g)}
 let best=Infinity,perm=[];
 function recGroup(i){
  if(i===groups.length){let code=0,b=1;for(let a=0;a<n;a++)for(let j=a+1;j<n;j++){if(rows[perm[a]]>>perm[j]&1)code+=b;b*=2}best=Math.min(best,code);return}
  let g=groups[i];function rec(sub,mask){if(sub===g.length){recGroup(i+1);return}
   for(let p=0;p<g.length;p++)if(!(mask>>p&1)){perm.push(g[p]);rec(sub+1,mask|1<<p);perm.pop()}
  }rec(0,0)
 }recGroup(0);return best
}
function rowsOf(mask,n){let rows=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++){if(mask>>b&1)rows[i]|=1<<j;else rows[j]|=1<<i}return rows}
function strong(rows,n){let all=(1<<n)-1;for(let r=0;r<n;r++){let vis=1<<r;for(;;){let next=vis;for(let i=0;i<n;i++)if(vis>>i&1)next|=rows[i];if(next===vis)break;vis=next}if(vis!==all)return false}return true}
function H(rows,n){let N=1<<n,dp=new Uint32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let p=dp[m*n+i];if(!p)continue;for(let v=rows[i]&~m;v;v&=v-1){let j=31-Math.clz32(v&-v);dp[(m|1<<j)*n+j]+=p}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
let reps=[0],counts=[];
for(let n=2;n<=8;n++){
 let can=new Set();
 for(let old of reps){let ro=rowsOf(old,n-1);for(let z=0;z<(1<<(n-1));z++){let r=ro.map((v,i)=>v|((z>>i&1?1:0)<<(n-1)));r.push(((1<<(n-1))-1)^z);can.add(canon(r,n))}}
 reps=[...can];let out=[];
 for(let m of reps){let ro=rowsOf(m,n);let h=H(ro,n);if([7,21,63].includes(h))out.push([m,h,strong(ro,n),canon(ro.map((x,i)=>((1<<n)-1)^x^(1<<i)),n)])}
 counts.push([n,reps.length,out])
}
console.log(JSON.stringify(counts));
```
The canonical extension is exhaustive by vertex deletion, canonical sorting checks every degree-preserving isomorphism, and DP counts ordered paths by incrementally adjoining an out-neighbor. All masks fit 28 bits, counts ≤8!, so arithmetic is exact.

## Exact self-converse analogue, new sevenfold threshold

The SCC sequence of a self-converse tournament is a reverse-converse palindrome. Let c_j(x)=δ_(j,1)(1+x)+s_j^SC(x), allowing no center, one singleton center, or one self-converse nontrivial strong center. Choosing its arbitrary left-half tournament of height g, its mirror has the same height. Therefore
T_h^SC(x)=sum_(g²j=h) T_g(x²)c_j(x).
This gives eventual quasipolynomial behavior of period dividing2, and for squarefree h>1 it simplifies to s_h^SC(x)/(1−x²). For 63, the only possible central heights 7 or63 are both unavailable self-conversely, proving the global SC exclusion also directly.

For h=7·3^k, the central height must contain 7 to odd exponent. Neither 7,21 nor63 can occur as this self-converse strong center. At k=3 the Paley tournament P7 has H=189 and reversing involution i→−i. At k=4 there is a strong self-converse 9-site tournament of H=567 with row out-neighbor masks
[458,480,499,246,99,257,32,368,88].
Bits are indexed 0..8; involution i→8−i reverses every arc. Literal subset path DP gives 567 and strong reachability in both directions. Adjoining one directed triangle to each end preserves self-converseness and multiplies H by9. Thus **the self-converse sevenfold ladder has exactly three excluded heights 7,21,63 along it, and every 7·3^k, k≥3, is attained self-conversely.** This is a stricter threshold than ordinary Chan–Pak's two holes on this ladder. For odd k≥3 the maximal number of nontrivial strong factors in a half is (k−3)/2, attained on sufficiently large odd orders with P7 center; for even k≥4 it is (k−4)/2, attained on sufficiently large odd orders using the 9-site center. The period-two statement can be sharpened separately if even-order centers are supplied. Neither claim asserts that every other odd number is attainable self-conversely.

Three archive lenses: [7/21/63 square-sum and Chan–Pak ladder](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [marked 21–63 Zsigmondy lift](https://github.com/eliottcassidy2000/math/blob/main/research/zsigmondy-six-primitive-power-and-marked-21-63-lift.md), [heptagon 21-cycle investigation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_57_heptagon_21_residual_cuts_20261127/README.md). Peer higher-cover modular controllability addresses congruence shadows; the polynomial fibers here are exact heights and retain the strong components and converse involution. The unrestricted Chan–Pak conjecture remains unresolved.
