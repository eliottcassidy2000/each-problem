# Opus S74: uniform coprime single-lift rigidity, all-height marked floors at 13
Source [opus S74](https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b). The archived 96 checks missed the first tail exception to the claimed 1/12 uniform floor, and the pigeonhole reasoning must use oriented residues rather than the six folded pairs.

## Theorem 1: signed residue pinning and an explicit gap
For an integer bank of p-1 positive speeds, p>=3 odd, assume every speed is coprime to p when p is prime (equivalently nonzero mod prime p). If p is prime and M=1/p, every nonzero raw residue occurs exactly once. Indeed for a missing nonzero residue choose a unit a with the missing residue times a equal to +1 mod p. At t=a/p the only possible active marks have residue -1 (or none are active). Move by delta=1/(2pV) in the direction increasing all their distances (V=max speed). Other marks begin >=2/p and lose at most 1/(2p); active marks gain at least v_min/(2pV). No active distance crosses above 1/2 because 1/p+1/(2p)<=1/2. Thus the missing residue forces M>=1/p+v_min/(2pV). This is the precise orientation argument turning folded pairs into p-1 raw requirements. It does not handle a runner divisible by p: that is a separate premise of the archive's chain.

## Theorem 2: every proper single lift at every odd p>=7 with gcd(r,p)=1 is strict
Let W={1,...,p-1} minus r, add x=r+pk for k>=1. If gcd(r,p)=1 and p>=7 odd (not necessarily prime), M(W)>1/p. The only exceptions for odd p=3,5 in this coprime lane are (p,r,k)=(3,1,1) and (5,2,1).

Proof, first window. Choose a unit a with ar=-1 mod p. At t=a/p, choose positive epsilon. Every remaining base label v has av=-j mod p for a unique j=2,...,p-1. Its distance is >1/p for 0<epsilon<(j-1)/(pv), including the j=p-1 mark that initially sits at 1/p. The added x is also at -1/p modulo 1 and becomes safe again after epsilon>2/(px); it stays safe until epsilon=1/x. For k>=2, x>2(p-1), so there is room before every j-window closes. For k=1, x=p+r>p-1, all j>=3 windows still have room; only j=2 needs 2v<x, with v the least positive residue of 2r mod p. This holds when r<p/3 or r>p/2 (the latter gives v=2r-p). The p=3 equality case is isolated; for p>=7 coprime r it cannot be r=p/3 or p/2.

Second window for p/3<r<p/2. Here r>=3 if p>=7, and among 1,...,p-1 the only multiples of r are r and 2r. Choose b with pb=1 mod r, and t=b/r+epsilon. At epsilon0=1/(2rp), the remaining multiple 2r has distance exactly 1/p; every other original runner has distance at least 1/r-(p-1)/(2rp)=(p+1)/(2rp)>1/p. The added x has fractional part 1/r+x epsilon0=3/(2r)+1/(2p) (before reduction), which is strictly between 1/p and 1-1/p: the upper bound is at most 1/2+1/(2p), and p>=7. Increase epsilon slightly to make 2r strictly safe while retaining all strict inequalities. This closes the missing middle third, where the first window alone is not wide enough. The small exceptional cases give {2,4} and {1,3,4,7}; their maximum 1/p follows by pair-pinch enumeration (and the first is a dilated AP). All other small coprime cases are already covered by the first-window proof. This is a full analytic, unbounded-height theorem, not an induction on the number of lifts.

## Theorem 3: exact all-height minima at p=13
For each hole r, the minimum of M when x=r+13k, k>=1, is listed below. The table supplies a sharp physical witness for every attaining x.
```
r | min | longest strict-safe core cell at min | cap | all x attaining | argmax
1 | 1/8 | 1/96 | 24 | 14 | 14:1/16
2 | 2/19 | 2/209 | 22 | 15 | 15:9/19
3 | 2/17 | 1/510 | 120 | 16,29 | 16:6/17;29:6/17
4 | 2/19 | 1/342 | 72 | 17,30 | 17:5/19;30:5/19,9/38
5 | 2/19 | 1/760 | 160 | 18,31 | 18:4/19;31:4/19
6 | 2/23 | 2/483 | 42 | 19 | 19:4/23
7 | 7/52 | 1/416 | 112 | 98 | 98:15/104
8 | 14/117 | 2/1287 | 154 | 112 | 112:44/117
9 | 14/130 | 1/650 | 140 | 126 | 126:29/130
10 | 14/143 | 1/1001 | 196 | 140 | 140:43/143
11 | 14/156 | 1/1404 | 252 | 154 | 154:71/156
12 | 14/169 | 1/1859 | 308 | 168 | 168:14/169
```
Proof: at the claimed minimum h the other 11 speeds have a nonempty open safe cell of length L. A single added speed x that prevents every strict witness must cover this cell by one closed bad tooth of width 2h/x. Thus x<=floor(2h/L), with no hypothesis on height. Clip all remaining allowed x exactly; the only empty open-cell leaves are the tabulated walls. Their exact maxima are independently certified by the pair sums (including 2v) and all reduced numerator positions in the half circle. This includes the six high-hole cases previously proved parametrically in [S51](https://github.com/eliottcassidy2000/each-problem/commit/d11bd8085fd3e749b5b3026819871f941cff8001); the additional result is the complete low-hole table and equality lists. The global proper-single-lift minimum is 14/169 at 12->168, strictly below the archived 1/12 but above 2/25. At r=9,10,11,12, the true minima lie beyond the archived k<=8 range.

The general multiple-lift extrapolation at 1/12 is false: [S54 two-lift example](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a) has exactly 2/25. This proves all coprime single lifts strict for p>=7, not arbitrary multiple lifts, arbitrary noncoprime hole at composite modulus, or a proof of unrestricted LRC.

## Replay (exact integers)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);let g=gcd(n<0n?-n:n,d);return [n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sub=(a,b)=>F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
function clip(U,v,H,D){let V=[];for(let [a,b] of U){
 let start=Number(a[0]*BigInt(v)/a[1]),stop=Number(b[0]*BigInt(v)/b[1]);
 for(let j=start;j<=stop;j++){let L=F(D*j+H,D*v),R=F(D*j+D-H,D*v);
 let l=cmp(a,L)>0?a:L,r=cmp(b,R)<0?b:R;if(cmp(l,r)<0)V.push([l,r])}}return V}
function longest(U){return U.reduce((m,[a,b])=>{let w=sub(b,a);return cmp(w,m)>0?w:m},[0n,1n])}
let h=[[1,8],[2,19],[2,17],[2,19],[2,19],[2,23],[7,52],[14,117],[14,130],[14,143],[14,156],[14,169]],out=[];
const expected=[[14],[15],[16,29],[17,30],[18,31],[19],[98],[112],[126],[140],[154],[168]];
function max(V){let best=[0n,1n];for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){
 let q=V[i]+V[j];for(let a=0;a<=q/2;a++){let d=Math.min(...V.map(v=>{let x=v*a%q;return Math.min(x,q-x)})),f=F(d,q);if(cmp(f,best)>0)best=f;}}
 return best}
for(let r=1;r<=12;r++){
 let C=Array.from({length:12},(_,i)=>i+1).filter(i=>i!==r);
 let [H,D]=h[r-1],U=[[[0n,1n],[1n,2n]]];
 for(let v of C)U=clip(U,v,H,D);
 let W=longest(U),cap=Number(2n*BigInt(H)*W[1]/(BigInt(D)*W[0])),wall=[];
 for(let x=r+13;x<=cap;x+=13)if(!clip(U,x,H,D).length){wall.push(x);if(cmp(max([...C,x]),F(H,D)))throw Error("minimum")}
 if(String(wall)!==String(expected[r-1]))throw Error("wall");
 out.push({r,H,D,W:W.join("/"),cap,wall});
}
console.log(out);

```
