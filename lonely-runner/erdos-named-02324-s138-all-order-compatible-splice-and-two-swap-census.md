# S138 — compatible splice theorem, five infinite actual families, exact two-swap second-gap census through n60

Source [codex S138](https://github.com/eliottcassidy2000/math/commit/9c687f1db1f05248bb30cdc4ff6f849806b84d75) found exactly two C27 two-hole rows through added height40. The previous [S133 all-height certificate](https://github.com/eliottcassidy2000/each-problem/commit/84a066fe5371a48aea625951f2b56e92d724ce6c) already closes that local target. Here supply the analytic splice mechanism for arbitrary order and a much broader exact census.

## Compatible omission theorem
Let S be any finite positive integer core. Replace some distinct original speeds R⊂S by named new speeds w_r (distinct and not in S). Assume every pair r<s in R satisfies
- d=s−r belongs to the retained core S\R;
- d≤r (the pair is comparable);
- λ(r+s)<gcd(r,s) for the threshold λ<1/4 under consideration.

Then at any t where the whole jointly modified row is **strictly** safe at λ, at most one of the omitted original speeds can fail strict safety. In particular, if every individual replacement has M≤λ, the joint row also has M≤λ. Moreover if every single has M<λ, then the joint row has M<λ (using weakly safe witnesses and strictly bad originals).

Proof of the pair obstruction: if ||rt||,||st||≤λ, the retained d gives λ<||dt||≤2λ. Write dt=j+u with λ<|u|≤2λ (unique centered representative). Since rt=rj/d+ru/d, let g=gcd(r,d)=gcd(r,s). If rj/d is not integral its distance to the integers is at least g/d; subtracting |ru/d|≤2rλ/d leaves distance >λ because λ(r+s)=λ(2r+d)<g. If integral, |ru/d|>λ because r≥d, and |ru/d|<1−λ because g≤d. Both contradict the assumed bad original. For the weak witness version use <λ for the two bad originals and ≥λ for d, with the same arithmetic. Once at most one bad original remains, take its single-replacement row (or any one if none), obtaining the corresponding witness. QED.

At λ=2/(2n−1), any pair of omitted original AP speeds with gcd≥2, comparable sizes and retained difference satisfies the strict inequality automatically. This yields compatible cliques of simultaneous swaps, not just a probabilistic independence approximation. Qualitatively, the same proof works at λ=1/n. If all single maxima are below the pairwise thresholds it implies M(joint)≤max(single maxima). If every single is tight and the jointly inserted speeds are nonzero mod n, this proves the joint is tight, because t=1/n is a closed witness.

Using the [S55 exact upper-tail formula](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f), for r=n−d≥n/2 and w=kr≥n, M(single)=max(1/n,k/(kr+J)), J first integer≥d coprime to r. The individual second-gap criterion is precisely J≥ceil(kd−k/2). Thus fixed same-parity deficits d_i with n of that parity, for n sufficiently large, have automatic pair gcd≥2, comparability and retained differences. The individual tests are finite congruence constraints in n: every integer j from d_i to ceil(k_i d_i−k_i/2)−1 must share a prime factor with n−d_i. Their conjunction is periodic modulo the product of the finitely many primes in those ranges. This gives a literal arithmetic recipe for infinite compatible multi-swap families.

## Five exact infinite two-swap families

Write C=2n−1. Every following listed family has M=2/C except the explicitly stated subgroup of B and C. All are analytic compatible splices, with lower bound from a missing unit shell at C.
|family|condition|removed|inserted|
|--|--|--|--|
|A|n≡3 mod6, n≥9|n−3,n−1|2n−6,2n−2|
|B|n≡4 mod10, n≥14|n−4,n−2|2n−8,2n−4|
|C|n≡14 mod30, n≥14|n−4,n−2|2n−8,3n−6|
|D|n≡4 mod30, n≥34|n−4,n−1|2n−8,2n−2|
|E|n≡6 mod42, n≥48|n−6,n−2|2n−12,2n−4|

The first removed speed is a multiple respectively of6,10,10,30,42. It covers the required nonunit interval (3..4,4..6,4..6,4..6,6..10). The second speed's gap is1 or2. For multiplier2 the gap2 condition only requires evenness; in C multiplier3 requires a multiple6, hence n≡14 mod30. Differences 2,2,2,3,4 respectively retained; gcd≥2 and comparable. Every listed row is therefore ≤2/C.
For equality, at least one removed speed has a missing unit shell (S136 criterion). In A/D the hole n−1 is always a unit; in E the hole n−2 is a unit since n≡0 mod3. In B/C the two missing shells are unit unless their respective gcd with C, which divides7 and3, is nontrivial. The doubled introduced shells 7,3 (in C the second introduced shell n−5) do not refill either hole at the stated orders.

**Exceptional exact subgroup n≡74 mod210 in B and C.** Both holes are nonunit exactly when n≡4 mod7 and n≡2 mod3 within the n≡4 mod10 progression. At these n, the r=n−4 and s=n−2 first coprime J's are exactly9 and5 respectively. For B both single rows are tight 1/n (their untruncated ratios are 2/(2n+1)); the compatibility theorem gives ≤1/n, and all inserted speeds are nonzero mod n, so equality. Thus an explicit infinite tight two-splice family occurs (no novelty/priority claim relative to the general tight-replacement literature).
For C in this subgroup the joint maximum is exactly **3/(3n−1)**. Single r row is tight; single s row has M=3/(3n−1). Compatibility gives the upper bound. For the lower let Q=3n−1, j=(2Q+3)/5 integer since n≡4 mod5. At t=j/Q the added3s=Q−5 has signed residue ±3, and the added2r is a multiple of5 whose fractional phase 3(2r)/(5Q) lies in the safe arc. Surviving original speeds v in residue classes 0,1,3,4 mod5 are safe by vt=2v/5+3v/(5Q); if v≡2 mod5, the largest such surviving v is s−5, whose gap from1 is at least4/Q. Hence attained clearance3/Q. The formula is NOT the unit-excess 2/C ledger.

## Complete finite-order, infinite-height census

All 2-replacement sets (inserted integers distinct and ≥n) for every n=5,...,60 with M≤2/(2n−1) are found by a **proven all-height** search. Use exact good intervals at threshold δ=2/C on [0,1/2]. After choosing r deletions, for m remaining outsider speeds a longest current strict-good interval L implies smallest next speed ≤floor[4m(C−4)/(C(C−4m)L)], by the periodic duty-excess argument of [S133](https://github.com/eliottcassidy2000/each-problem/commit/84a066fe5371a48aea625951f2b56e92d724ce6c). Here C−4m>0 for n≥5,m≤2. At terminal, a strict-good open component (a,b) is covered by closed outsider teeth iff ceil(wb−2/C)≤floor(wa+2/C). A branch with no core-good intervals would produce an infinite family and is explicitly recorded. None occurs in these 56 orders.

**2,809,958 verified exact prefixes, 40 retained sets, no infinite-prefix exceptions.** Max caps across orders406 and326. At n14 the exact ALL heights two-hole frontier is precisely (10,12)→(20,24) and (20,36), proving archived S138 local target. At every n=14..60, every retained row is precisely one of the five analytic families above, no other rows. This last statement is finite-order only. At n13 there is the isolated non-splice (4,6)→(17,19), M=2/25 although its individual rows have M=2/19 and2/23. Thus the compatibility implication is sufficient not necessary, and a converse in general would be false.

Nonempty orders (n: retained count): 5:4,6:2,7:4,8:9,9:3,13:1,14:2,15:1,21:1,24:1,27:1,33:1,34:2,39:1,44:2,45:1,48:1,51:1,54:1,57:1. Other orders through60 have none. The exact search below enforces all integer arithmetic via safe-integer checks and verifies the floor by division inequalities; no floating decision is accepted without those exact inequalities.

## Three historical joins and peer
- [THM761 multi-exception sheet covering bound](https://github.com/eliottcassidy2000/math/commit/b1773eefb46039d3709dcbcf7710b56dbc71402a): previously one scaled sheet family had a union tariff; here incompatibility of two simultaneous omitted speeds gives a different clique combinatoric.
- [THM1745 Gaussian multi-straddle MAX aggregation](https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872): the max rather than sum rule now appears as an exact inequality for actual compatible runner swaps, not an equivalence between moment and runner problems.
- [THM1840 coprime-pair charge return](https://github.com/eliottcassidy2000/math/commit/292ace8830025dc849d18f2c6b2450c7533a1000): the denominator d/g is the genuine rational separation in the pair obstruction. Unlike a scalar sumset this retains the gcd.
- Peer [S5992 complementary split common-sheet margin](https://github.com/eliottcassidy2000/each-problem/commit/ac3ce4ee311a8b447c1875e1d079cc90e1102707): this likewise requires actual correlated phase rather than independent choices. [S205 higher-rank torus peel](https://github.com/eliottcassidy2000/each-problem/commit/002d768e4c255b66eceb11f147b199b5362cd46d) is complementary: our relation-rich core has an explicit forbidden pair, rather than a general dimension criterion.

No unrestricted LRC solution or universal five-family classification is claimed.

## Exact replay (JS)
```javascript
function safe(x){if(!Number.isSafeInteger(x))throw Error('unsafe');return x} function cmp(a,b){return safe(safe(a[0]*b[1])-safe(b[0]*a[1]))} function fl(a,b){safe(a);safe(b);let q=Math.floor(a/b);if(!(safe(q*b)<=a&&a<safe((q+1)*b)))throw Error('floor');return q}
function max(a,b){return cmp(a,b)>=0?a:b}function min(a,b){return cmp(a,b)<=0?a:b}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function len(a,b){let n=safe(safe(b[0]*a[1])-safe(a[0]*b[1])),d=safe(a[1]*b[1]),g=gcd(n,d);return [n/g,d/g]}
function inter(A,B){let i=0,j=0,C=[];while(i<A.length&&j<B.length){let a=max(A[i][0],B[j][0]),b=min(A[i][1],B[j][1]);if(cmp(a,b)<0)C.push([a,b]);if(cmp(A[i][1],B[j][1])<0)i++;else j++}return C}
function search(n){let C=2*n-1,cache=new Map(),counts=[0,0],caps=[0,0],tails=[],out=[];
function good(v){if(cache.has(v))return cache.get(v);let G=[];for(let j=0;j<Math.ceil(v/2);j++){let a=[C*j+2,C*v],b=min([C*j+C-2,C*v],[1,2]);if(cmp(a,b)<0)G.push([a,b])}cache.set(v,G);return G}
function cover(A,z){for(let [a,b] of A){let lo=(z*b[0]*C-2*b[1]),ld=b[1]*C,hi=z*a[0]*C+2*a[1],hd=a[1]*C;if(-fl(-lo,ld)>fl(hi,hd))return false}return true}
function visit(R,A,V,m){if(!A.length){tails.push({R,V,m});return}let L=[0,1];for(let [a,b]of A)L=max(L,len(a,b));let N=4*m*(C-4)*L[1],D=C*(C-4*m)*L[0];if(!Number.isSafeInteger(N)||!Number.isSafeInteger(D))throw Error("unsafe");let cap=fl(N,D);caps[2-m]=Math.max(caps[2-m],cap);for(let v=V.length?V.at(-1)+1:n;v<=cap;v++){counts[2-m]++;if(m===1){if(cover(A,v))out.push({R,V:[...V,v]})}else visit(R,inter(A,good(v)),[v],m-1)}}
for(let r=1;r<n;r++)for(let s=r+1;s<n;s++){let A=[[[0,1],[1,2]]];for(let v=1;v<n;v++)if(v!==r&&v!==s)A=inter(A,good(v));visit([r,s],A,[],2)}
return {n,counts,caps,tails,out}}
let tot=0,count=0;for(let n=5;n<=60;n++){let r=search(n);if(r.tails.length)throw Error('tail');tot+=r.counts.reduce((a,b)=>a+b,0);count+=r.out.length; if(n>=14){let E=[];if(n%6===3)E.push({R:[n-3,n-1],V:[2*n-6,2*n-2]});if(n%10===4)E.push({R:[n-4,n-2],V:[2*n-8,2*n-4]});if(n%30===14)E.push({R:[n-4,n-2],V:[2*n-8,3*n-6]});if(n%30===4)E.push({R:[n-4,n-1],V:[2*n-8,2*n-2]});if(n%42===6)E.push({R:[n-6,n-2],V:[2*n-12,2*n-4]});if(JSON.stringify(r.out.map(JSON.stringify).sort())!==JSON.stringify(E.map(JSON.stringify).sort()))throw Error('family '+n)}if(n%10===0)console.log(n,tot,count)}
if(tot!==2809958||count!==40)throw Error('totals');console.log(tot,count)
```
