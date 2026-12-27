# Exact D3-constrained affine extrema at fixed deficit

Use the local consecutive-coast grammar: from closing depth zero, prepend a token 01^L, 0≤L≤M, taking the even-boundary depth d to
```
max(0, 3L−2, d−2(L+1)).
```
Reject an intermediate new depth zero; require starting depth 1 or 2. This is the backward local test, not future certification of the orbit. Fix M≥2, j tokens and deficit Δ=Σ(M−L). We give exact affine extrema for this full local test, not only for the ramp inequality. At fixed M,Δ and large j, *every affine extremizer* costs an initial physical seed of order 2^m, where m=(M+1)j−Δ is its shortcut length. This is stronger for these extremizers than the [general near-saturation height bound](https://github.com/eliottcassidy2000/each-problem/commit/066ad7f5cbd7fc8816a46a5fd47949b85a) for arbitrary orders.

## Enumerate skeletons, not long words

Let C be the token L=M, and let the skeleton be all deficient tokens in their temporal order. Its length r is at most Δ; its positive deficiencies sum to Δ. There are r+1 gaps in which to put C runs. Each candidate skeleton is paired with a subset of these gaps required to be nonempty.

Every backward even-boundary depth is ≤3M−2. Therefore C *resets* that depth to 3M−2, independent of the suffix. One C or any longer positive C run has the same effect in the local legality test (with no intermediate zero). So the starting test depends only on the skeleton and on which gaps are nonempty, not on their positive lengths. The accepted words are precisely all ways to add the excess C's in those named gaps.

In the shifted coordinate x+2 each token is y→a_L y+1 with a_L=3^L/2^(L+1), strictly increasing in L. The carry for i then j exceeds that for j then i by a_j−a_i, with the same total slope. Composing more maps on either side preserves this comparison. Subject to one C remaining in each named gap, move any surplus C to the last named gap to maximize and to the first named gap to minimize. Each move crosses deficient letters, so any nontrivial such move is strict. This proves the optimizer for that skeleton/gap choice; take the best over all accepted choices. For Δ≥1 there are at most
```
Σ_(r=1..Δ) binom(Δ−1,r−1) 2^(r+1) = 4·3^(Δ−1)
```
stories to test (fewer after enforcing cap, j and legality). The all-saturated case is a single test. Thus this is finite in the deficit, independently of the number of saturated repeats. Each fixed story's extremal affine constant is of the form Uρ^j+V, ρ=3^M/2^(M+1), through iterating its one variable C-run. For fixed M,Δ the extremal story therefore eventually stabilizes, allowing genuine ties when the whole coefficient pair agrees. The mandatory opening even step, if it is counted separately, changes the compared constants by the same term at fixed total slope.

## Integral price of the actual carry winners

A maximizing or minimizing word cannot leave surplus C's in any other named gap, by the strict exchange. Therefore it has a saturated run of length at least j−2Δ preceded by at most 2Δ tokens. Let B=2^(M+1), ρ=3^M/B, d=3^M−B, γ=(2·3^M−B)/d. A run of length t forces B^t | d(u+γ) at its own input u, while each previous token increases u+γ by at most a factor ρ. Hence any positive realization of an extremizer satisfies
```
x+γ ≥ B^(j−2Δ)/(d ρ^(2Δ)).
```
Since m=(M+1)j−Δ, this is Ω_(M,Δ)(2^m) for fixed M,Δ and large j. Every parity word has a positive representative ≤2^m for the bare shortcut parity tube. Thus the *smallest* parity representative of every carry extremizer is Θ_(M,Δ)(2^m). A separate future D3 test can discard that representative, not make it smaller. In particular exact affine extremization is not a reliable recipe for finding low-height representatives. For general nonextremal near-saturated words use the weaker bound in the [seed-height note and cap-two correction](https://github.com/eliottcassidy2000/each-problem/commit/10cbe2b556b98c5ac151c3149533a68935785e66). No convergence, globally funded cap, or impossibility of a high realization follows.

This separates the [local non-tight wall count](https://github.com/eliottcassidy2000/each-problem/commit/b4b7e7b51bffb81c5c07527ba2046fb63846a852) from the least-residue problem. Archive lenses: [tight-word rational automata](https://github.com/eliottcassidy2000/math/commit/4cd63082f1d4ea2a3a008b8a55504f3ae466d1a9) keep the reset behavior; [finite-state ribbon packing](https://github.com/eliottcassidy2000/math/commit/844706ab1cd3e8372a5010ead563390a55600d16) keeps the marked local boundary; [two-slot moment threshold](https://github.com/eliottcassidy2000/math/commit/867d5ece7a20dc68a15722d2c77bda5fdbc9bf1c) suggests comparing candidate transfer coefficients only after the true boundary state is fixed.

The replay verifies both extremal carries in 157 complete cells against direct enumeration of 585,500 short words at caps 2–4.

```js
const assert=x=>{if(!x)throw Error('certificate')};
function legal(w,M){let d=0;for(let j=w.length-1;j>=0;j--){
 let L=w[j];d=Math.max(0,3*L-2,d-2*(L+1));if(!d)return false;
 }return d===1||d===2;}
function carry(w){let b=0n,t=1n;
 for(const L of w){let q=1n<<BigInt(L+1);b=3n**BigInt(L)*b+q*t;t*=q;}return b;}
function solve(M,J,D){
 let lo=null,hi=null,LW="",HW="";
 const upd=w=>{const a=carry(w),s=w.join("");if(lo===null||a<lo){lo=a;LW=s;}if(hi===null||a>hi){hi=a;HW=s;}};
 function go(ds,k){
  if(!k){
   const C=J-ds.length;if(C<0)return;
   for(let m=0;m<1<<(ds.length+1);m++){
    let slots=[];for(let i=0;i<=ds.length;i++)if(m>>i&1)slots.push(i);
    if(slots.length>C||!slots.length&&C)continue;
    const W=t=>Array.from({length:ds.length+1},(_,i)=>[...Array((m>>i&1)+(i===t?C-slots.length:0)).fill(M),...(i<ds.length?[ds[i]]:[])]).flat();
    const x=W(slots[0]),y=W(slots.at(-1));
    assert(legal(x,M)===legal(y,M));if(legal(x,M)){upd(x);upd(y);}
   }return;
  }
  if(ds.length<J)for(let d=1;d<=M&&d<=k;d++)go([...ds,M-d],k-d);
 }
 go([],D);return [lo,hi,LW,HW];
}
let cells=0,words=0;
for(let M=2;M<=4;M++)for(let J=1;J<=8;J++){
 const d=new Map();
 function all(w,def){
 if(w.length===J){words++;if(legal(w,M)){const z=carry(w),p=d.get(def);if(!p)d.set(def,[z,z]);else{if(z<p[0])p[0]=z;if(z>p[1])p[1]=z;}}return;}
 for(let i=0;i<=M;i++)all([...w,i],def+M-i);
 }
 all([],0);
 for(let D=0;D<=Math.min(J*M,6);D++){
   const x=solve(M,J,D),p=d.get(D)||[null,null];assert(x[0]===p[0]&&x[1]===p[1]);cells++;
 }
}
const examples=[];
for(let h=0;h<=3;h++)examples.push([h,...solve(3,12+h,3+h).slice(2)]);
console.log({cells,words,examples});
```
