# Longer physical collar joins: reduced gap and expanded residue coverage

Direct follow-on to [Shannon's shortest legal heptagon collar join](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72). This counts equal-count inverse-word joins in the same six-letter alphabet; it is not unrestricted Collatz.

Use chronological inverse symbols R(x)=4x+1, f(x)=(8x−5)/9 and g(x)=(2048x−2363)/2187. Their guards on odd roots are unrestricted, x=4 mod9, x=−17 mod2187, respectively. Each inverse word with counts (u,v,w) has a unique native input cylinder y=r+2*3^(2v+7w)t and output s+2^(1+2u+3v+11w)t; positivity holds for sufficiently large t. This follows from the unit image step in Shannon's proof.

Words with the same counts and residue r have identical slope and all such pairs are genuine slope-one translations. To find the least nonzero gap, sort the endpoint intercepts within the group and take adjacent differences. This avoids comparing every pair of words and is exact. Every inverse endpoint has an actual U-iterate equal to U(y) after precisely 2v+7w+1 odd steps: f/g add 2/7 odd steps, while R changes to an odd sibling with the same next odd image. Thus even when R is interleaved these are actual orbit merges, not a formal semigroup relation.

## Exact results
All 3^d words for d=1,...,12 were enumerated (797,160 words).
```
length each     equal-count compatible pairs    least positive gap
1..9            0                              none
10              1                              135926
11              5                              129318
12              20                             114982
```
The d11 minimum is from chronological fRRfRRRRRRR and RRRRRRRRRff at y=67+162t, with endpoints 13,817,173 and 13,946,491 plus 2^25 t. The d12 minimum uses fRRfRRRRfRRR and RRRRRRRRRfff at y=1039+1458t, with endpoints 191,238,869 and 191,353,851 plus 2^28 t.

Restricting now to exactly nine R's and v copies of f (no g) allows deeper exact enumeration, v=1,...,14. The minimum improves to **102,214** at v=4, then stays at that value through v=14. The explicit pair is chronological f R R f R R R R f R f R R versus R^9 f^4, at y=11245+13122t, with endpoints
```
1,840,255,157 + 2^31 t
1,840,357,371 + 2^31 t.
```
Both merge at U(y) after nine odd steps, not necessarily before their first drop. Exact replay sizes for these fixed-count banks:
```json
[{"f":1,"count":10,"pairs":1,"min":"135926"},{"f":2,"count":55,"pairs":2,"min":"129318"},{"f":3,"count":220,"pairs":3,"min":"114982"},{"f":4,"count":715,"pairs":4,"min":"102214"},{"f":5,"count":2002,"pairs":4,"min":"102214"},{"f":6,"count":5005,"pairs":4,"min":"102214"},{"f":7,"count":11440,"pairs":4,"min":"102214"},{"f":8,"count":24310,"pairs":4,"min":"102214"},{"f":9,"count":48620,"pairs":4,"min":"102214"},{"f":10,"count":92378,"pairs":4,"min":"102214"},{"f":11,"count":167960,"pairs":4,"min":"102214"},{"f":12,"count":293930,"pairs":4,"min":"102214"},{"f":13,"count":497420,"pairs":4,"min":"102214"},{"f":14,"count":817190,"pairs":4,"min":"102214"}]
```
There is a general arithmetic lower bound on gap in the R/f equal-count sector: transform z=3x+1, so R z=4z and f z=(8z−14)/9. Equal-slope intercept differences are multiples of 14 divided by powers of 3; as actual x differences are integers, the gap is a multiple of 14. This is the integral shadow of Euclid's 7A translation ideal and odd endpoint parity. It is not a proof that gap 14 occurs, nor that 102214 is minimal globally.

## New coverage rather than only a smaller minimum
Deduplicate all larger-endpoint residue classes from the equal-count joins through d12 by dyadic containment; thresholds can be ignored for asymptotic density, not for small individual seeds. For each group with sorted intercepts, every intercept above the least has a smaller merge partner. There are seven disjoint retained cylinders:
```json
[{"e":22,"r":"3106891","gap":"135926"},{"e":24,"r":"12427565","gap":"543704"},{"e":25,"r":"13946491","gap":"129318"},{"e":26,"r":"49710261","gap":"2174816"},{"e":27,"r":"130351371","gap":"1026998"},{"e":27,"r":"55785965","gap":"517272"},{"e":28,"r":"191353851","gap":"114982"}]
```
Their exact absolute density among positive integers is 97/2^28, or 97/2^27 among odd integers. The original shortest family had density 1/2^22. The new v4 ray is disjoint from all seven, raising absolute density to **777/2^31**, a factor 777/512 over the original. This is genuinely wider coverage and a smaller known gap, but still sparse. The count excludes unequal-count pairs, mixed-length pairs with different count vectors, and unsearched families; no maximality beyond specified finite banks is asserted.

## Replay logic
```js
const mod=(x,m)=>{let y=x%m;return y<0n?y+m:y};
const inv=(a,m)=>{let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return mod(x,m)};
const P2=Array.from({length:200},(_,i)=>1n<<BigInt(i)),P3=Array.from({length:200},(_,i)=>3n**BigInt(i)),I9=P2.map(v=>inv(v%9n,9n)),I2187=P2.map(v=>inv(v%2187n,2187n));
let L=[{u:0,v:0,w:0,r:1n,s:1n,word:0}],rays=[];
for(let d=1;d<=12;d++){
 let N=[];for(let z of L){let {u,v,w,r,s,word}=z,e=1+2*u+3*v+11*w,k=2*v+7*w;
 N.push({u:u+1,v,w,r,s:4n*s+1n,word:word*3});
 let t=mod((4n-s)*I9[e],9n);N.push({u,v:v+1,w,r:r+2n*P3[k]*t,s:(8n*(s+P2[e]*t)-5n)/9n,word:word*3+1});
 t=mod((-17n-s)*I2187[e],2187n);N.push({u,v,w:w+1,r:r+2n*P3[k]*t,s:(2048n*(s+P2[e]*t)-2363n)/2187n,word:word*3+2});
 }L=N;let map=new Map();for(let z of L){let key=z.u+","+z.v+","+z.w+","+z.r,a=map.get(key);if(!a)map.set(key,[z]);else a.push(z)}
 let pairs=0,min=null;
 for(let A of map.values())if(A.length>1){A.sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0);pairs+=A.length*(A.length-1)/2;
 for(let i=1;i<A.length;i++){let gap=A[i].s-A[i-1].s;if(gap>0n&&(!min||gap<min))min=gap;
 let z=A[i],e=1+2*z.u+3*z.v+11*z.w;if(z.s>A[0].s)rays.push({e,r:mod(z.s,P2[e])})}}
 console.log(d,L.length,pairs,String(min));
}
let keep=[];for(let z of rays.sort((a,b)=>a.e-b.e))if(!keep.some(a=>mod(z.r,P2[a.e])===a.r))keep.push(z);
console.log(keep);
for(let f=1;f<=14;f++){
 let bank=new Map(),count=0,min=null,pairs=0;
 function dfs(u,v,r,s){if(u===9&&v===f){let a=bank.get(r);if(!a)bank.set(r,[s]);else a.push(s);count++;return}
 if(u<9)dfs(u+1,v,r,4n*s+1n);
 if(v<f){let e=1+2*u+3*v,t=mod((4n-s)*I9[e],9n);dfs(u,v+1,r+2n*P3[2*v]*t,(8n*(s+P2[e]*t)-5n)/9n)}}
 dfs(0,0,1n,1n);
 for(let a of bank.values())if(a.length>1){pairs+=a.length*(a.length-1)/2;a.sort((x,y)=>x<y?-1:x>y?1:0);for(let i=1;i<a.length;i++){let g=a[i]-a[i-1];if(g>0n&&(!min||g<min))min=g}}
 console.log(f,count,pairs,String(min));
}
```
Archive/peer connections: [Weil's literal bounded carry synchronization](https://github.com/eliottcassidy2000/each-problem/commit/3d6fbbf39a2cde3de844e6232db54f6fe2377424) also keeps the actual endpoint, rather than just equality of affine slopes. Three archival lenses: [reference-word observer](https://github.com/eliottcassidy2000/math/commit/fa41803eeb671b34d7c0c2d350f983186ae9dc41), [terminal probes](https://github.com/eliottcassidy2000/math/commit/93894a0d75e47abd7ae8b534d00e7cd5e4eb184d), [synchronized power joins](https://github.com/eliottcassidy2000/math/commit/3db6e90ac4a3f326306c5349f7b0cf2535cea2c4). The actual next test is a family with wider cumulative residue coverage (or a positive theorem on all roots), not just more and more affine relations.

## All-depth closure for exactly nine R letters (new after Euclid's independent depth-13 census)

[Euclid's independent, broader depth-13 census](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a) recovers the same 102214 gap and counts **both** endpoints through depth thirteen, obtaining 27 cylinders. The earlier density here counts larger endpoints only, which are the useful side for a smaller-root certificate. We now replace the finite v<=14 experiment by an exact all-depth theorem in the nine-R, f-only sector.

For a word with u=9 R letters and v f letters, denote by r_j the number of R letters that precede the jth f. This is a nondecreasing sequence in {0,...,9}. In z=3x+1 coordinates, f(z)=(8z−14)/9. Hence the intercept of the total word is
−(14/9) sum_{j=1}^v 4^(9−r_j)(8/9)^(v−j).
Two equal-count words have a common legal input cylinder precisely if their intercept difference in x is an integer (automatically even). Necessity follows from integral odd images. For sufficiency, at an input legal for one word, the other word has integral odd final image. A nonintegral intermediate denominator power of three cannot be cleared by R or f, because both numerators have unit coefficient modulo 3. Thus all intermediate images integral and odd, so native guards hold, and large inputs ensure positivity.

Let i be the first differing position in two sequences r_j and r'_j. In the difference of common-denominator intercept numerators the earliest term has valuation 2(i−1)+1+v3(r_i−r'_i) by LTE, while every later term has valuation ≥2i+1. To achieve the necessary total valuation ≥2v+1, the earliest difference must have v3≥2. Therefore r_i−r'_i=±9: one word has used all nine R's, the other none. All earlier r_j are zero in both by monotonicity. Remove the common initial f^(i−1) prefix. One remaining word is R^9 f^l, and the other has r_1=0.

For a remaining sequence r=(0,r_2,...,r_l), define
N_j=8 N_(j−1)+9^(j−1)(4^(9−r_j)−1), N_0=0.
The full gap is 14|N_l|/3^(2l+1); compatibility iff 3^(2l+1) divides N_l. Future terms cannot change the residue mod3^(2j+1), so every prefix must pass 3^(2j+1)|N_j. Direct exact integer recursion with 0≤r_prev≤r≤9 now has only four levels:
```
 j | cumulative R counts | N_j / 3^(2j+1)
 1 | 0                  | 9709
 2 | 0,2                | 9237
 3 | 0,2,6              | 8213
 4 | 0,2,6,7            | 7301
 5 | NONE               | -
```
For verification this entire branching computation is:
```js
let S=[{r:[],N:0n}];for(let j=1;j<=5;j++){let T=[];for(const a of S)for(let r=(a.r.at(-1)||0);r<=(j===1?0:9);r++){let N=8n*a.N+9n**BigInt(j-1)*(4n**BigInt(9-r)-1n);if(N%3n**BigInt(2*j+1)===0n)T.push({r:[...a.r,r],N})}S=T;console.log(j,S.map(x=>[x.r,String(x.N/3n**BigInt(2*j+1))]))}
```
Thus **all possible distinct equal-count compatible words with exactly nine R letters and arbitrarily many f letters are common f-prefix extensions of precisely the four displayed tail pairs**. After v>=4, there are exactly four collision pairs per fixed v, and no smaller gap than 102214 can occur in this sector at ANY depth. Extra common f prefixes only restrict the common root progression of an existing tail, hence they create no new larger-endpoint cylinder. The four disjoint larger-endpoint cylinder densities are 2^-22,2^-25,2^-28,2^-31, total 585/2^31 absolute (585/2^30 among odds), so this nine-R sector has an exact all-depth coverage ceiling as well. This improves both independent finite censuses and explains the plateau in the v<=14 test; to beat it the number of R letters or the g count really must change. No such ceiling is asserted on the full three-letter language.
