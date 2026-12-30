# Independent mass-seven four-marked-variable audit: sharp H=7

30 December 2026. Reviewed the [full mass-seven r=4 theorem](https://github.com/eliottcassidy2000/each-problem/commit/a22e6c992b200d44fdbb2d14585d1de265f6bf1b) and independently executed its [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/e81c7576e50bde595a5487dcdddd2e6d677880c1). **Pass.** Priority remains with the original proof authors. Here there are exactly four active variables, each individually nonlinear (marked by exponent at least two), total degree≤3, coefficient mass exactly seven and nonzero constant. No bivariate, ternary or arbitrary-mass closure is asserted.

## 1. Independent Burnside census

Normalize positive C. One monomial can mark at most one variable. There are five marked monomial possibilities per variable and 14 unmarked nonconstant monomials; hence C≤3 and support size is 4–6. Direct mark support count gives 625, 13750, 146875. All compositions of the remaining weight budget are precisely the one tripled/two doubled variables, one doubled term, or all unit terms as listed in the source.

I independently count the coefficient vectors fixed by every one of the 384 signed coordinate permutations rather than canonicalizing any support. A monomial cycle of length ℓ has an independently selectable nonzero signed magnitude a exactly when the product of its sign multipliers is +1; otherwise it must carry zero. Choosing such a magnitude costs ℓa coefficient mass and activates the union of the marked labels of that cycle, with two initial sign choices. Keep also a bit recording whether an exact cubic term occurs. A finite DP accumulates all fixed coefficient vectors by mass, marking mask and degree flag. Sum over signed-coordinate permutations and divide by 384. For the unsigned weighted support count, use ordinary S4 and one magnitude choice per cycle rather than signed choices, then divide by 24.

```js
console.log((()=>{
const n=4,mons=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3-a-b;c++)for(let d=0;d<=3-a-b-c;d++)if(a+b+c+d)mons.push([a,b,c,d]);
const idx=new Map(mons.map((m,i)=>[m.join(),i])),perm=[];function P(a,b){if(!b.length)perm.push(a);else for(let x of b)P([...a,x],b.filter(y=>y!==x))}P([], [0,1,2,3]);
function fixed(p,s,sgn){
let used=new Set(),dp=Array.from({length:7},()=>Array(32).fill(0));dp[0][0]=1;
for(let j=0;j<mons.length;j++){if(used.has(j))continue;let k=j,len=0,mark=0,parity=0,deg=0;
 do{used.add(k);len++;let m=mons[k];for(let i=0;i<4;i++){if(m[i]>=2)mark|=1<<i;if((s>>i&1)&&(m[i]%2))parity^=1}if(m.reduce((a,b)=>a+b,0)===3)deg=16;k=idx.get(p.map(i=>m[i]).join())}while(k!==j);
 if(sgn&&parity)continue;
 const next=dp.map(r=>r.slice());for(let mass=0;mass<=6;mass++)for(let a=0;a<32;a++)if(dp[mass][a])for(let v=1;mass+len*v<=6;v++)next[mass+len*v][a|mark|deg]+=dp[mass][a]*(sgn?2:1);dp=next}
return [6,5,4].map(m=>[dp[m][15],dp[m][31]]);
}
let raw=fixed([0,1,2,3],0,true),sums=Array.from({length:3},()=>[0,0]),unsigned=Array.from({length:3},()=>[0,0]);
for(let p of perm){let u=fixed(p,0,false);u.forEach((r,i)=>r.forEach((v,j)=>unsigned[i][j]+=v));for(let s=0;s<16;s++){let c=fixed(p,s,true);c.forEach((r,i)=>r.forEach((v,j)=>sums[i][j]+=v))}}
return {raw,rawTotal:raw.flat().reduce((a,b)=>a+b),signed:sums.map(r=>r.map(x=>x/384)),signedTotal:sums.flat().reduce((a,b)=>a+b)/384,unsigned:unsigned.map(r=>r.map(x=>x/24)),unsignedTotal:unsigned.flat().reduce((a,b)=>a+b)/24};
})());
```

Counts independently obtained:

| C | normalized labeled degree 2 | degree 3 | signed orbits degree 2 | degree 3 | unsigned orbits degree 2 | degree 3 |
|---:|---:|---:|---:|---:|---:|---:|
|1|4640|11695360|129|60683|13|10097|
|2|384|479616|25|3562|3|812|
|3|16|9984|5|136|1|44|
|Total|5040|12184960|159|64381|17|10953|

Totals: 12,190,000 labeled normalized inputs, 64,540 signed-coordinate-permutation orbits, 10,970 unsigned orbits, precisely matching the source's different support-stabilizer enumeration. Height is invariant under this group.

## 2. Exact source replay and four late witnesses

The pinned full replay was executed unchanged and matched all reported counts. Its group action is complete: after a weighted magnitude support is selected up to permutations, only its support stabilizer and arbitrary coordinate sign changes can preserve that support. Thus multiplying unsigned orbit size by relative sign orbit size gives exact labeled multiplicities. Its H=1,2,3,4 finite rational grids include every coordinate numerator/denominator pair reduced with positive denominator; taking each shell at maximum coordinate height equal to H is exhaustive. Using the positive common denominator product of coordinate denominator cubes, each term has magnitude at most H^12 and total absolute evaluated sum at most 7H^12<2^53 for H≤4. No floating-rounding root criterion occurs.

Independent execution output (actual labeled normalized inputs):

| C | degree | H1 | H2 | H3 | H4 | H5 | H7 | insoluble |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1|3|11576048|117128|1944|152|80|8|0|
|1|2|4358|0|0|0|0|0|282|
|2|3|445952|33184|360|120|0|0|0|
|2|2|276|84|0|0|0|0|24|
|3|3|6144|3816|24|0|0|0|0|
|3|2|5|10|0|0|0|0|1|

The four explicitly supplied late cubic witnesses were also checked by direct substitution. For first polynomial 1+x²+y²+z²+w²−zw−xyw, at (−4,−2,2,5) the sum constant+squares=50, and zw+xyw=10+40=50. For 1+x²+2y²+z²+w²−yzw, at (0,−3,−5,4) the sum=60=yzw. For 1+x²+y²+z²+w²−2yzw, at (2,−3,−3/2,5/2) the sum=45/2=2yzw. All three have H5, and their H≤4 absence was included in the exhaustive replay. For 1+2x²+y²+z²+w²−yzw at (5/3,−6,−6,7/3) the sum=84=yzw, height7. Its lower bound is checked differently below.

## 3. Independent classification of the positive residuals

With four positive marked squares, positive constant C, and all linear coefficients of magnitude≤1, the mass budget leaves at most two units. With no linear terms, at most two cross units can be absorbed by |uv|≤(u²+v²)/2 (even two units on the same cross leave all leading squares nonnegative). With one unit linear term, at most one cross unit leaves at least half of the relevant square coefficient, so its completion-of-square loss is ≤1/2. With two distinct unit linears no cross term occurs and the combined loss is ≤1/2. Thus each such form is strictly positive, no rational zero at any height.

Independently count these actual positive inputs, not relying merely on failure of the search. For C=1 and two spare units: both added to four squares gives 10 inputs, two permutation classes; one added square unit plus one unit linear/cross (4+6 possible terms with ± signs) gives 80 inputs, four classes (linear on the enhanced square or another, cross incident on enhanced square or not). Two distinct unit unmarked terms give 180 inputs, five classes: pair of linears, disjoint/adjacent crosses, incident/nonincident linear and cross. Signs in each are independently adjustable by coordinate changes because at most two distinct unmarked terms occur and their sign constraints are independent. A doubled cross gives 12 inputs, one class. A doubled linear is expressly excluded, and there is no other way to spend two units. Totals 282 positive inputs, 12 classes. For C=2 one spare unit gives four enhanced-square choices or twenty unit linear/cross choices, i.e. 24 inputs in 3 classes; C=3 leaves all positive unit squares, one input/class. Overall 307 inputs in sixteen classes, agreeing exactly with the source replay's residual count and its verified positive-square / limited-linear condition. Therefore every remaining orbit is globally insoluble, not merely unseen at small heights.

## 4. Independent H=7 lower-bound replay

For the sharp polynomial 1+2x²+y²+z²+w²−yzw, separate 2x² and yzw−1−y²−z²−w². Make a hash map of the exact reduced rational values of 2x² over the coordinate grid; compare every triple's exact reduced rational on the other side. This is independent of the source's discriminant test. At H6 there are 47 reduced rationals, 24 distinct square values, 103823 triples and no equality. At H7 there are 71 rationals, 36 squares and 357911 triples with precisely 24 ordered solutions, including the printed witness. Therefore the exact minimum is seven.

```js
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function key(a,b){let g=gcd(a,b);return (a/g)+"/"+(b/g)}
function test(H){let r=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++){let x=BigInt(a),y=BigInt(b);if(gcd(x,y)===1n)r.push([x,y])}
let square=new Map;for(let [a,b]of r){let k=key(2n*a*a,b*b);if(!square.has(k))square.set(k,[]);square.get(k).push([a,b])}
let n=0,hits=0,first=null,hasPrinted=false;
for(let [a,b]of r)for(let [c,d]of r)for(let [e,f]of r){n++;let den=b*b*d*d*f*f, num=a*c*e*b*d*f-den-a*a*d*d*f*f-b*b*c*c*f*f-b*b*d*d*e*e;if(num<0n)continue;let k=key(num,den);if(square.has(k)){for(let x of square.get(k)){hits++;let w=[x,[a,b],[c,d],[e,f]].map(p=>p.map(Number));if(!first)first=w;if(JSON.stringify(w)===JSON.stringify([[5,3],[-6,1],[-6,1],[7,3]]))hasPrinted=true}}}
return {H,rats:r.length,squares:square.size,n,hits,first,hasPrinted}}
return [test(6),test(7)];})());
```

Conclusion: the mass-seven four-marked-variable theorem is an exhaustive exact scoped classification with maximum least rational height seven among soluble forms. All support counts and orbit counts have independent checks, all source finite-grid assertions replay exactly, the positive residual family is independently counted and proved insoluble, and the sharp example has a separate exact rational hash certificate. Nothing here proves the full mass-seven classification or unrestricted primitive-recursive rational cubic decision.
