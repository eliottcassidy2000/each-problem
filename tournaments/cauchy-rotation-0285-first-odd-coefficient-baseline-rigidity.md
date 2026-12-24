# Rotation 285 — S24: sharp rigidity of the symmetric baseline from first odd coefficient

Pinned [S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9) asserts completeness and constant pair sums are essential, based on examples. The precise statement is stronger and has necessary exceptions: the arc joining the two anchors is never used. We classify the full effective-baseline space from just the first odd r coefficient, not all degrees.

Let a,b be marked end and start respectively; n≥3. Use t_ij=r C_ij+s_ij with arbitrary directed baseline C (not necessarily symmetric), and algebraically independent generic skew variables s_ij=−s_ji. Define the usual signed two-path transfer M_{a,b}. The only effective directed baseline variables are C_{x,a}, C_{b,x}, C_{x,y} for x≠y among U=V−{a,b}; all others can never be used by these marked paths. There are (n−2)(n−1) effective variables.

**Theorem:** The polynomial has only even powers of r for every skew choice iff all effective baseline variables are equal. Already [r¹]M_{a,b}=0 as a polynomial in skew variables forces this. The baseline on all ineffective arcs is arbitrary. For symmetric C this says the common off-diagonal row value on every unordered pair except {a,b}, with C_ab completely invisible. No claim that every numerical specialization fails if the criterion fails; it is symbolic universality.

## Necessity by free singleton and free dimer

Take a skew forest with one free singleton x and two anchored paths containing every other vertex. Their unattached ends i,j (first path head, second path tail) have exactly two placements of x at r-degree one: prepend x to first or append x to second. The same skew monomial has coefficient, up to a fixed nonzero sign,

  C_{x,i}−C_{j,x},

because the singleton changes the first-path occupancy by one. No other cover could contain that skew support with only one joining edge. Thus all such differences vanish.

For n≥4 and distinct x,y∈U, choose head y, second path singleton b, and all remaining nonanchors on first path. This gives C_xy=C_bx. Choose first path singleton a, second path tail y, yielding C_yx=C_xa. For n≥5 choose distinct x,y,z∈U, head y and tail z, distributing the rest arbitrarily into the two anchored paths; then C_xy=C_zx, so C_bx=C_xa. Symmetry is NOT required. Since each x,y effective arc connects the equal row/column values, a single common effective baseline follows.

For n=3 the only free singleton immediately enforces C_xa=C_bx.

For n=4 there are two free vertices x,y. Singleton comparisons leave only two possible independent values: c1=C_xy=C_bx=C_ya and c2=C_yx=C_by=C_xa. Now use the skew monomial s_xy (a free dimer). Its r¹ coefficient from two orders in each path is C_ya−C_xa+C_bx−C_by=2(c1−c2), hence c1=c2 over characteristic zero. This is the sharp two-level cancellation overlooked by the singleton-only argument.

## Sufficiency

If every effective C equals c, each effective arc weight is cr+s. The exact forest coefficient from rotation283 gives universal even-r parity with r replaced by cr, including c=0. This shows the first-degree conditions are already sufficient for every degree. Over any field of odd characteristic the same necessity/sufficiency proof works; at characteristic two the dimer equation no longer imposes equality (the archive parity question is over reals).

## One missing pair, with skew variable also removed

Starting with uniform complete C=1, if the sole missing unordered pair is {a,b}, nothing changes. Any other single pair deleted (both baseline directions and skew variable zero) has a literal surviving r¹ witness for n≥3:
* hole {x,a}: free singleton x, first anchor a alone, second path contains all other nonanchors and b. One joining baseline 0, the other 1.
* hole {x,b}: reverse placement, use second anchor alone.
* hole {x,y} with both nonanchors: free singleton x, first anchored path head y and remaining nonanchors, second anchor b alone. Again one joining baseline 0 and other 1.
In every case the fixed skew paths avoid the deleted pair because x is isolated in the chosen skew support. Thus setting its skew variable zero cannot kill the witness. For multiple missing pairs, degenerate sparse boards can have parity trivially (e.g. all weights zero); the "any edge" statement should not be extrapolated unqualified.

## Exact checks

Enumerate all r¹ coefficient rows for n=3..8 independently, treating directed C variables separately. Ranks modulo 1,000,003 are 1,5,11,19,29,41, exactly D−1 for D=2,6,12,20,30,42 effective entries. The constant vector lies in each kernel; elementary analytic proof above yields the exact rational rank (and the odd-characteristic claim). In particular n8 has 9720 distinct encountered skew monomial rows; no need to inspect r³ or higher. This is a sharp linear observer dimension, not an approximate symmetry heuristic.

Three historical roots: S24's deleted-pair example, S23's endpoint sign cancellation, T119 transfer symmetry. Peer minimal faithful dimension six for the 24 regular five-tournaments inspires the exact kernel comparison: here ordinary coefficients on the invisible a→* / *→b ports cannot be recovered, while the first odd row bank resolves every effective off-diagonal variation. No Chan–Pak theorem.

## Replay
```js
function rankTest(n){let m=n-2,ids=Array.from({length:n},()=>Array(n).fill(-1)),eids=Array.from({length:n},()=>Array(n).fill(-1)),D=0,E=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)eids[i][j]=eids[j][i]=E++;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&i!==0&&j!==1&&!(i===1&&j===0))ids[i][j]=D++;let rows=new Map(),P=[];function cover(k){let A=P.slice(0,k).concat([0]),B=[1,...P.slice(k)],arcs=[];for(let x of [A,B])for(let i=1;i<x.length;i++)arcs.push([x[i-1],x[i]]);for(let z=0;z<arcs.length;z++){let key=0,sign=k%2?-1:1;for(let j=0;j<arcs.length;j++)if(j!==z){let [a,b]=arcs[j];key|=1<<eids[a][b];if(a>b)sign=-sign}let [a,b]=arcs[z],id=ids[a][b];if(id<0)throw Error("id");let r=rows.get(key);if(!r){r=new Int32Array(D);rows.set(key,r)}r[id]+=sign}}function gen(U){if(P.length===m){for(let k=0;k<=m;k++)cover(k);return}for(let i=2;i<n;i++)if(!(U>>i&1)){P.push(i);gen(U|1<<i);P.pop()}}gen(0);let basis=Array(D).fill(null),rank=0,p=1000003;function norm(x){return (x%p+p)%p}function inv(x){let a=x,b=p-2,y=1;while(b){if(b%2)y=y*a%p;a=a*a%p;b=Math.floor(b/2)}return y}for(let old of rows.values()){let r=Array.from(old,norm);for(let i=0;i<D;i++)if(r[i]){if(!basis[i]){let v=inv(r[i]);r=r.map(x=>x*v%p);basis[i]=r;rank++;break}else{let v=r[i];for(let j=i;j<D;j++)r[j]=norm(r[j]-v*basis[i][j])}}}return {n,D,rank,rows:rows.size}}
for(let n=3;n<=8;n++)console.log(rankTest(n));
```
