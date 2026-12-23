# S51: complete all-order, all-height AP single-replacement classification

**Proved for every n>=4, all removal sites and all outsider heights.** S51's finite n=14 swap census and our [S42 coprime-removal theorem](https://github.com/eliottcassidy2000/each-problem/commit/ef5374fc4a9dbf5131e6c3fe57b611a310893bbe) are now upgraded to the entire one-replacement family. This is not a classification of two or more swaps or of all lonely-runner speed sets. No claim of literature priority: the familiar multiplier-two tail sufficient condition is already attributed to Goddyn–Wong in [HYP-2893](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2893-goddyn-wong-tilers-are-jacobsthal-accelerations.md); the proof here establishes necessity as well as sufficiency for arbitrary integer outsider and arbitrary multiplier.

Historical [S51 mathematical close](https://github.com/eliottcassidy2000/math/commit/11bae40062193513b827cb5c365beeb2d94e7e64), [receipt](https://github.com/eliottcassidy2000/math/commit/0d63b053eb3f5d25f380b38184760a390f25cda4).

## Classifier
Take E={1,...,n-1} minus {r}, plus {w}, where 1<=r<n and w>=n. Define s=n-r and J=min{j>=s:gcd(j,r)=1}; J is in [s,n-1] for r>=2.

**M(E)=1/n iff either**
- (n,r,w)=(5,2,7) or (6,2,9), or
- 2r>=n, w=k r with integer k>=2, and k s<=J.

All other members have **M(E)>1/n**. The tail condition is exactly that [s,k s-1] contains no unit modulo r, including arbitrary k, not only k=2. At n=14 it yields the unique GW replacement 12→24, without a height cap. The all-order coprime deletion gate of S42 is consistent, but no assumption of coprimality is needed now.

## 1. Exact deleted-core safe intervals

For the AP {1,...,n-1}, M<=1/n by the circular pigeonhole of 0,t,...,(n-1)t (a gap<=1/n gives a present difference speed). Hence at every *strict-safe* time of the deleted core, ||r t||<=1/n. Write t=a/r+epsilon with |epsilon|<=1/(nr). For r>=2, a must be a unit modulo r: if g=gcd(a,r)>1 then speed r/g is retained and its distance is <=1/(ng)<1/n. By reflection t→1-t it is enough to describe epsilon>=0 on all unit numerators.

Let j_a be the unique integer in [s,n-1] congruent to -a^{-1} mod r. This window has r consecutive labels; j_a is the greatest retained speed with phase (r-1)/r at a/r. For every 0<=epsilon<=1/(nr), any nonmultiple speed with starting residue k/r, 1<=k<=r-2, stays strictly safe: j epsilon<1/r and the phase cannot reach 1-1/n or zero. Speeds with starting residue (r-1)/r impose epsilon < s/(nr j_a); the greatest of those speeds is precisely the binding owner j_a. No wrap is possible in this displacement range. For multiples of r other than r, there are none if 2r>=n. If 2r<n their phase j epsilon <1/r<=1/2, and the smallest such multiple 2r requires epsilon>1/(2nr).

Consequently with a fixed unit a the positive side strict-safe interval is exactly

    0 <= epsilon < s/(nr j_a)          if 2r>=n,
    1/(2nr) < epsilon < s/(nr j_a)     if 2r<n.

For the first case epsilon=0 is included. Both have positive length because j_a<=n-1 and, in the second case, j_a<2s. Also the upper endpoint <=1/(nr) since j_a>=s. As a varies, the j_a run through all units in [s,n-1]; the largest positive displacement arises at j_a=J. Negative intervals are reflected positive ones. Thus we have a complete exact geometric description, not an approximation to the core measure.

If r=1 separately, strict-safe core is t in (1/(2n),1/n) and its reflection: near zero all j=2..n-1 must lie between 1/n and 1-1/n. Its interval length 1/(2n) exceeds any single weak danger band of w>=n when n>4; at n=4 only w=4 could have equal length but its phase at the lower endpoint is 1/2. So no null replacement at r=1.

## 2. Tail and middle removal, 2r>=n

Every unit a/r itself is strictly safe for the remaining core. Thus a null replacement must have ||wa/r||<=1/n<1/r, forcing r|w. Write w=kr, k>=2. Its danger band centered at a/r covers the whole positive interval iff w*s/(nr j_a)<=1/n, i.e. k s<=j_a. The interval starts at its center; it cannot hop to another band across a strict gap. Taking all a reduces to k s<=J. Reflection proves the same condition on the negative sides. This proves exact necessity/sufficiency for the tail and includes the empty middle case 2r=n (J=r+1<2s).

The case w multiple of n cannot occur in the successful tail: n|kr would imply k>=n/gcd(n,r)=n/gcd(s,r)>=n/s>J/s. Consequently t=1/n is weak-safe and the M value really equals 1/n.

## 3. Early removal, 2r<n: reduction to a tiny finite arithmetic front

Let L=1/(2nr). For a null outsider, every positive and negative core interval is contained in a *single* closed weak danger band. At the two inner boundary points a/r±L, write the signed residues of w(a/r±L) in [-1/n,1/n]. On the positive side the residue at the starting endpoint cannot equal +1/n: subsequent increasing phases would be strict-safe for the outsider. On the negative side the analogous residue cannot equal -1/n. Add the two signed residues. This gives
    ||2wa/r|| < 2/n < 1/r.
The left side is a multiple of 1/r as a circle distance. Hence r divides 2w. Set z=2w/r (integer with zr even). Its central phase wa/r is y=0 if z is even, and y=1/2 if z is odd (the latter requires r even, so a odd). All unit centers therefore share exactly the same signed phase.

On the longest interval, after multiplication by w and scaling phases by n, the endpoints are
    A=ny+z/4, B=ny+z s/(2J).
All positive and negative intervals are bad iff some integer K satisfies
    nK-1 <= A <= B <= nK+1.
This is now an exact arithmetic criterion, necessary and sufficient by the interval description. Its span B-A=z(2s-J)/(4J)<=2 implies z<=8J/(2s-J).

Elementary unit-gap bound: every interval of floor(r/2)+1 consecutive integer labels has a unit modulo r (for r>=2). To see it, use the explicitly ordered units ±1 and, if r odd, (r±1)/2; if r=0 mod4 use r/2±1; if r=2 mod4 and r>=6 use r/2±2. All are units; their largest cyclic gap is <=floor(r/2)+1. The small cases r=2,3,4,5,6 satisfy the same direct gap bound. Thus J<=s+floor(r/2)<3s/2 since r<s. This forces z<24.

Moreover A>1 because z/4=w/(2r)>=n/(2r)>1, so K>=1. Therefore for z even we need z>=4(n-1), and for z odd z>=2n-4. With z<24 this yields n<=6 in the first case and n<=13 in the second. Only this tiny finite arithmetic front remains. Enumerate n=4..13, r>=2 with 2r<n, integer z from ceil(2n/r) to23 and zr even. Test A/B versus a common band with integer denominators 4 and 2J; the only passing tuples are (n,r,w)=(5,2,7),(6,2,9). Both are weak-safe at t=1/n. This completes all orders and all scales.

## 4. Scope and recovered mechanisms

The exact one-hole geometry explains the different types of GW petal: a late hole opens directly around every unit phase a/r so the new runner must share that clock; an early hole leaves a cavity *away* from the unit phase, permitting the half-integer clock in two small cases. This distinction is physically meaningful; a whole-prime or unordered measure histogram erases it.

- [HYP-2893 Jacobsthal accelerations](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2893-goddyn-wong-tilers-are-jacobsthal-accelerations.md) already gives the familiar sufficient doubled tail; the exact endpoint owner proves all multipliers and no nonmultiple tail repair.
- [HYP-2954 missing-picture bridge](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2954-lrc14-missing-picture-bridge.md) separates first-order unit petals from two-block repairs; our j_a interval is a literal owner coordinate answering the one-hole part.
- [Boundary moment adjunction](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/07-reflections/lrc14-boundary-moment-adjunction-missing-picture-codex.md) links boundary currency to the actual geometry rather than a statistic. The inner endpoints with strict one-sided exclusions are the reason the early outsider's doubled phase must vanish; weak endpoint data alone would lose this.
- The peer [Klein S312 minimum-height signed period blockers](https://github.com/eliottcassidy2000/each-problem/commit/851f4bcdfa41d2957e74a31b690df0042d8639e6) keeps actual witness clocks rather than a finite period guess; the present all-height reduction is analogous but operates only on one-hole APs.

Independent rational interval intersections on 3,157 deleted cores for 4<=n<=80, 50,942 candidate outsider checks with provable height caps, exactly match the classifier. The symbolic formula further enumerates 267 strict-null one-replacement triples through n=1000 (two early, 265 late); this census is illustrative, not the proof.

## Exact replay (standalone JS)
```js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function bands(n,v){let A=[];for(let i=0;i<v;i++)A.push([[n*i+1,n*v],[n*(i+1)-1,n*v]]);return A}
function intersect(A,B){let out=[],i=0,j=0;while(i<A.length&&j<B.length){let a=max(A[i][0],B[j][0]),b=min(A[i][1],B[j][1]);if(cmp(a,b)<0)out.push([a,b]);if(cmp(A[i][1],B[j][1])<0)i++;else j++;}return out}
function predicted(n,r){
 if(r===1)return [];
 let s=n-r,J=s;while(gcd(J,r)!==1)J++;
 let ans=[];
 if(2*r>=n){for(let k=2;k*s<=J;k++)if(k*r>=n)ans.push(k*r)}
 else for(let z=Math.ceil(2*n/r);z<24;z++){
  if(z*r%2)continue;let y=z%2,L=2*n*y+z,U=n*y*J+z*s,K=Math.floor((L+4)/(4*n));
  if(L>=4*(n*K-1)&&U<=2*J*(n*K+1))ans.push(r*z/2)
 }
 return ans
}
let checks=0,cores=0,hits=[];
for(let n=4;n<=80;n++)for(let r=1;r<n;r++){
 let E=[[[0,1],[1,1]]];for(let v=1;v<n;v++)if(v!==r)E=intersect(E,bands(n,v));
 let longest=[0,1];for(let [a,b]of E){let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];longest=max(longest,d)}
 if(!longest[0])throw Error("empty");let cap=Math.floor(2*longest[1]/(n*longest[0])),actual=[];
 for(let w=n;w<=cap;w++){if(!intersect(E,bands(n,w)).length)actual.push(w);checks++}
 if(JSON.stringify(actual)!==JSON.stringify(predicted(n,r)))throw Error(JSON.stringify({n,r,actual,pred:predicted(n,r)}));
 if(actual.length)hits.push([n,r,actual]);cores++;
}
console.log({cores,checks,hits});
```
