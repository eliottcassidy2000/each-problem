# Transfer430 — gcd-aware bad-zone law for arithmetic quadruples

Final-index4141 [S128c74/THM-1146](https://github.com/eliottcassidy2000/math/commit/f6faac4cd478e8f49b884b74abbf693d7756209c) corrects the single-run claim. [429](https://github.com/eliottcassidy2000/each-problem/commit/20c8ee6c6a4d175158050f7ac4459ae5486a3d52) gives the exact consecutive law. The same local formula extends to every arithmetic progression with spacing d, at a>=420d.

Put g=gcd(a,d), r=dj mod a in 0..a−1, r' = d(a−1−j) mod a. Let J be the integer interval defined by
   42r >=10a−3d,
   14r(a+3d) <=(4a−17d)(a+3d)+12d².
For the four speeds a,a+d,a+2d,a+3d, the full a-gap j is bad (no surviving piece longer than 1/(7(a+3d))) iff r or r' belongs to J. Thus the exact number of bad gaps is 2g times the number of multiples of g in J. The two residue windows are disjoint. For fixed d the total fraction tends to 2/21, and the bad loci on the physical circle lie in 2d narrow mirrored neighborhoods, not just two.

Proof: in scaled coordinate x=a(t−j/a), the phases are e·r/a + (ed/a)x for e=1,2,3 up to integer shift. The limiting point set {0,u,2u,3u}, u=r/a, is the same as in transfer429. Its largest gap in first-half phase is max(u,1−3u); drift <=3d/a. A bad u must be in the two neighborhoods of [5/21,2/7] and its reflection, widened by at most 6d/a. In the first half the same four-gap analysis applies literally with real A=a/d and J0=r/d: centers (A−eJ0)/(A+e), radii A/(14(A+e)). The analytic proof in transfer429 only requires A>=420, not integer A or J0. Substitute A,J0 into its two inequalities to obtain the displayed test. In the other half reflect the physical gap j->a−1−j; the phase is r'/a and the first-half test then applies. Reflection is not just r->a−r, because the finite gap has a width before reflection. The map j->r visits each multiple of g exactly g times, and the residue bands are separated for a>=420d. Counting their lengths gives the limit. A whole-core selector for arbitrary non-AP quadruples is not claimed.

Exact replay over 72 arithmetic quadruples, 151452 marked gap checks:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function profile(a,j,d){let D=[a,a+d,a+2n*d,a+3n*d].reduce((d,v)=>d/gcd(d,14n*v)*(14n*v),1n),l=(14n*j+1n)*(D/(14n*a)),r=(14n*j+13n)*(D/(14n*a)),cuts=[];for(let v=a+d;v<=a+3n*d;v+=d){let h=D/(14n*v);for(let i=l/(14n*h)-1n;(14n*i-1n)*h<r;i++){let s=(14n*i-1n)*h,t=(14n*i+1n)*h;if(s<r&&l<t)cuts.push([s>l?s:l,t<r?t:r])}}cuts.sort((x,y)=>x[0]<y[0]?-1:1);let p=l,L=0n;for(let [x,y] of cuts){if(x-p>L)L=x-p;if(y>p)p=y}if(r-p>L)L=r-p;return [L,D]}
let tests=0;for(let d=1n;d<=9n;d++)for(let a=420n*d;a<420n*d+8n;a++)for(let j=0n;j<a;j++){let [L,D]=profile(a,j,d),r=d*j%a,rp=d*(a-1n-j)%a,one=r=>42n*r>=10n*a-3n*d && 14n*r*(a+3n*d)<=(4n*a-17n*d)*(a+3n*d)+12n*d*d;if((7n*(a+3n*d)*L<=D)!==(one(r)||one(rp)))throw Error([a,d,j]);tests++}console.log(tests)
```
