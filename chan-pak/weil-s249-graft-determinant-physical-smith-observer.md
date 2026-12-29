# Rooted grafts: determinant factor, exact physical Smith loss, and scalar observability

Transfer 619 / 5415, chronological index 5266, S225 (2026-11-08). [Recovered transfer proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md). This derives a general determinant criterion, proves the least possible full-rank gadget order within this precise graft grammar, and computes the physical integral information loss of the recovered gadget through arbitrary iteration. It does not exclude input-dependent O/Z/J simulation at the scalar level or prove unrestricted Chan–Pak.

## General determinant and minimum order

Use the source state x=(D,E,U,d), physical graft G_B, and its notation H,Q,s,e,alpha,delta,T,q,b. For |B|>=2 the transfer is

    K_B = [[H,-H,Q-H,2H-Q],
           [e,-e,delta-e,e-delta],
           [alpha,s-alpha,2T-alpha,3alpha-s-2T],
           [q,-q,b-q,2q-b]].

A direct integral elimination gives the exact determinant

    det K_B = -s e (H b - q Q).                                  (1)

Add column 1 to column 2; the latter is zero except for entry s in row 3. Expand there with negative sign. In the remaining 3x3 matrix add its second column to its third then subtract its first column from its third. Only row 2 in that column remains, equal to -e. The remaining 2x2 determinant is H(b-q)-q(Q-H)=Hb-qQ. This proves (1), without evaluating alpha,delta,T at all.

Thus full rank requires s,e nonzero and the two-cover ratio Q/H to change on root deletion. Having both a Hamilton starter and an ender at the root implies that the root reaches everyone and everyone reaches it; consequently the gadget is strong. A singleton uses the special singular J. A directed edge cannot have both. A three-site strong gadget is C3, with H=3,Q=12,q=1,b=4 and Hb=qQ, hence singular. The recovered order-four gadget has determinant -8; therefore four is the EXACT minimum order in this grammar. Direct enumeration of all 64 labeled four-site tournaments rooted at 0 gives 24 nonsingular cases: 12 determinant -8 and 12 determinant +72. The latter use roots with s=1,e=2 or the converse. Larger strong gadgets can be singular, and the sign of the ratio change is not monotone.

There is a full-rank example at EVERY order n>=4: the transitive tournament with its extreme arc reversed, rooted at the former source. Then s=e=1, q=1, H=1+2^(n-2). For Q use the two-path split sum: if both extremes lie in the same bin with l>=1 intermediate vertices, the count of that bin is 1+2^l; otherwise both bins are transitive. Thus Q=2^n+2(3^(n-2)-1) and b=2^(n-1). With t=n-2>=2, Hb-qQ=2(4^t-3^t-2^t+1)>0 because 4^t-3^t>2^t-1 for t>=2 (already at t=2, and powers preserve the inequality by induction). All these gadgets are strong. At odd n>=5 the determinant has exact two-adic valuation 2, by v2(3^t-1)=1 for odd t. At any n>=4, both Q and b are divisible by 4, by the [even-q ordered path-cover divisibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/298bf383eb05e0b9dc520450ae456db2b6262616), since n,n-1>=3. Thus 2 bits of determinant valuation is globally sharp, but no all-order exact valuation-minimum claim for each even n is made. The order-four minimum-size gadget loses at least 3 bits.

## Physical affine lattice

Every physical state satisfies D,d odd (Rédei with H(empty)=1), and U≡E mod2 because the singleton graft has D'=D-E+U also odd. Write

    x = (1+2u, 1+v, 1+v+2w, 1+2t).

The affine lattice of all integer linear combinations of physical states with coefficients summing to one is exactly this lattice. To see saturation, subtract the rooted singleton state (1,1,1,1); the following actual states give four coordinate differences of determinant ±1 in (u,v,w,t):

    rooted edge [2,0]:       (1,0,2,1) -> (0,-1,1,0)
    rooted C3 [4,1,2]:       (3,1,3,1) -> (1,0,1,0)
    rooted TT3 [6,0,2]:      (1,0,4,1) -> (0,-1,2,0)
    rooted sink [0,9,3,5]:   (3,3,3,3) -> (1,2,0,1)

The bracket lists are outgoing masks, root 0. The last board is a directed triangle followed by a sink. All entries are actual path and cover counts. This proves saturation of the AFFINE SPAN, not physical occupancy of every integer tuple.

For the source gadget K of determinant -8, the linear part in these coordinates is

    L = [[5,11,27,-22],
         [2,5,12,-12],
         [4,10,23,-14],
         [1,3,7,-6]],

with translation (2,-1,5,0). This is conjugate to K over Q under the physical difference-lattice basis.

## Exact all-iteration Smith loss

The characteristic polynomial of L (or K) is t^4-27t^3-37t²+31t-8. Mod 2 it is t(t+1)^3. Hence the zero eigenvalue has algebraic multiplicity one over F2, so for every j>=1 the kernel of L^j mod2 has dimension exactly one: the primary decomposition under coprime factors t and (t+1)^3 splits, and L is invertible on the latter. The determinant magnitude is 8^j. Smith normal form over the integers must therefore have exactly one nonunit invariant factor (all prime divisors are 2, and exactly one factor is even), namely

    SNF(L^j) = diag(1,1,1,8^j).

This proves an exact cyclic quotient of the physical difference lattice, not three independent one-bit losses. Iteration is affine, but differences follow L^j, so the image modulo any modulus M has index gcd(M,8^j) and every image has that many preimages in the affine lattice modulo M. No claim that every such residue is physically realized by a tournament.

## Four consecutive scalar readouts and sharp precision

Take normalized height u=(D-1)/2. After subtracting the known translations, four consecutive scalar readings from j=0,1,2,3 give the observation matrix

    P = [[1,0,0,0],
         [5,11,27,-22],
         [133,314,734,-488],
         [3741,8909,20825,-14042]].

Its determinant is 80016 and its exact Smith factors are (1,1,4,20004), from determinantal divisors 1,1,4,80016. Thus four exact scalar reads recover the four coordinates over Q. Over Z/M, the kernel size is gcd(M,4)*gcd(M,20004); this is also the ambiguity for ALL future normalized scalar reads, because Cayley-Hamilton makes every later difference reading an integral linear combination of the first four. In particular, for precision 2^k with k>=2 the four-read kernel has exactly sixteen elements; two extra readout bits suffice and are necessary to recover normalized physical lattice coordinates to a given two-adic precision. Necessity is on the full affine lattice (the two Smith exponents both equal 2), not necessarily on its nonlinear subset of realized single boards. For literal H rather than normalized u, the observations acquire one additional factor 2 in every row. The source's full-rank graft is therefore much stronger than a scalar count growth gate, yet the observed scalar clock still has a small exact integral tariff.

## Exact replay details

The determinant factors and four-site minimum can be checked with the source's small gadget counts; here independent arithmetic uses subset path DP and outgoing-mask enumeration. The state span and Smith factors were checked via minors. The following small standalone replay covers all 75 labeled root-0 gadgets through order 4 plus the explicit basis and observed minors. The determinant sign counts exclude order 1 and compute the factor from exact path-cover sums.

```js
function det(A){if(!A.length)return 1n;return A[0].reduce((s,x,j)=>s+(-1n)**BigInt(j)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function comb(n,k){let a=[];function r(s,i){if(s.length===k){a.push(s);return}for(;i<n;i++)r([...s,i],i+1)}r([],0);return a}
function smith(A){let g=1n,ans=[];for(let k=1;k<=A.length;k++){let t=0n;for(let i of comb(A.length,k))for(let j of comb(A.length,k))t=gcd(t,det(i.map(x=>j.map(y=>A[x][y]))));ans.push(t/g);g=t}return ans}
function stats(A){
 let n=A.length,F=(1<<n)-1,dp=Array.from({length:1<<n},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)dp[1<<i][i]=1n;
 for(let s=1;s<=F;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let t=A[i]&~s;t;t&=t-1){let j=31-Math.clz32(t&-t);dp[s|1<<j][j]+=dp[s][i]}
 let H=dp.map(v=>v.reduce((a,b)=>a+b,0n));H[0]=1n;
 let Q=m=>{let x=0n;for(let s=m;;s=(s-1)&m){x+=H[s]*H[m^s];if(!s)break}return x};
 return {H,Q,dp,F}
}
let count={},checked=0;
for(let n=1;n<=4;n++)for(let mask=0;mask<1<<(n*(n-1)/2);mask++){
 checked++;if(n===1)continue;let A=Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i;
 let {H,Q,dp,F}=stats(A),q=H[F^1],b=Q(F^1),e=dp[F][0],s=stats(A.map((x,i)=>F^x^(1<<i))).dp[F][0];
 let d=-s*e*(H[F]*b-q*Q(F));if(d){if(n!==4)throw Error("minimum");count[d]=(count[d]??0)+1}
}
let L=[[5n,11n,27n,-22n],[2n,5n,12n,-12n],[4n,10n,23n,-14n],[1n,3n,7n,-6n]];
let basis=[[0n,-1n,1n,0n],[1n,0n,1n,0n],[0n,-1n,2n,0n],[1n,2n,0n,1n]];
let P=[],row=[1n,0n,0n,0n];for(let i=0;i<4;i++){P.push(row);row=L[0].map((_,j)=>L.reduce((s,a,k)=>s+row[k]*a[j],0n))}
if(Math.abs(Number(det(basis)))!==1||det(L)!==-8n||det(P)!==80016n||smith(P).join()!=="1,1,4,20004")throw Error("Smith");
console.log({checked,count,observer:smith(P).map(String)})
```

## Archive and peer links

* [S225 physical state span](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md): four independent linear states are inherited; the fifth witness and affine saturation are the new integral read.
* [S222 extreme flip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md): the one-back arc now has a full-rank state action after marking.
* [S223 root-change local factors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md): the fixed-length residue law is a different ensemble; this exact one-graft Smith loss is deterministic and does not imply height-window mixing.
* [Shannon's ordered path-cover valuation](https://github.com/eliottcassidy2000/each-problem/commit/298bf383eb05e0b9dc520450ae456db2b6262616) supplies the universal two-bit determinant floor. The smaller physical affine basis and deterministic Smith factors distinguish that port cost from a loss of separate endpoint coordinates.
