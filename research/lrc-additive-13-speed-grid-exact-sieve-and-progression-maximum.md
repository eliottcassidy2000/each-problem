# Exact 13-point additive-grid sieve and exact physical progression clearance

The [seven-modulus progression and random-residue laws](https://github.com/eliottcassidy2000/each-problem/commit/ad60a41cf8f75605a78c2bdd0716ee0ed96ca723) ask whether a two-dimensional progression inherits a joint residue law. Yes: the intersection mask of actual index sites is sufficient, rather than any assumed independence of the seven obstructions.

For a fixed finite index shape I⊂Z², speed at (i,j) is a+i d+j e. The sieve is blocked when for every q=8,…,14 some speed is divisible by q. A local triple modulo 8 gives site masks S₂,S₄,S₈, and modulo 9 gives S₃,S₉. For each other prime p=5,7,11,13 let S_p be the corresponding mask. Uniform triples modulo Q=360360 split independently into these six prime-power banks by CRT. Conditional on local primitiveness (no prime dividing Q divides all three parameters), the local triples remain independently uniform in each restricted bank.

Fix a local triple modulo 8. It contributes only if S₈≠∅. Then require:
- modulo 9: S₉≠∅ and S₃∩S₄≠∅ (the actual shared witness for 12);
- modulo 5: S₅∩S₂≠∅; modulo 7: S₇∩S₂≠∅;
- modulo 11 and modulo 13: each corresponding mask nonempty.

Multiply the constrained local counts, then sum over the modulo-8 triple. This is the exact joint survival law for any fixed index shape, not an independence assertion about the seven divisibility events.

For the shape I=({0,1,2,3}×{0,1,2}) ∪ {(4,0)}, the blocked probabilities are:
```
all residue triples:       24699442069 / 169997667840 ≈ 0.1452928289
locally primitive triples: 2257825 / 17748926 ≈ 0.1272091055
```
The primitive-conditioned value is also the limiting fraction in growing cubic boxes of positive (a,d,e) with gcd(a,d,e)=1. Because I contains (0,0),(1,0),(0,1), the gcd of all speeds is exactly gcd(a,d,e). Möbius inversion in the three parameters gives the same coprimality density outside Q on every locally primitive residue class (the absolute tail Σ h^−3 is summable); collisions between distinct index sites have density zero. This assertion is about the additive-grid parameter model, not the distribution of all comparable speed tuples.

Exact replay:
~~~js
const probability=(I,primitive)=>{
function enumerate(q,p,levels){
 let out=[];
 for(let a=0;a<q;a++)for(let d=0;d<q;d++)for(let e=0;e<q;e++){
 if(primitive&&a%p===0&&d%p===0&&e%p===0)continue;
 let S=levels.map(k=>I.reduce((m,[i,j],u)=>m|((a+i*d+j*e)%k===0?1<<u:0),0));out.push(S)
 }return out;
}
const B=enumerate(8,2,[2,4,8]),C=enumerate(9,3,[3,9]),F=enumerate(5,5,[5]),G=enumerate(7,7,[7]),U=enumerate(11,11,[11]),V=enumerate(13,13,[13]);
let score=0n;
for(const [T,X,Y] of B)if(Y){
 const n5=F.filter(([L])=>L&T).length,n7=G.filter(([L])=>L&T).length,n3=C.filter(([Q,R])=>R&&(Q&X)).length;
 score+=BigInt(n5*n7*n3);
}
const n11=U.filter(([q])=>q).length,n13=V.filter(([q])=>q).length;
const num=score*BigInt(n11*n13),den=[B,C,F,G,U,V].reduce((a,c)=>a*BigInt(c.length),1n);
const gcd=(a,b)=>b?gcd(b,a%b):a;const h=gcd(num,den);
return {num:String(num/h),den:String(den/h),prob:Number(num)/Number(den),inter:String(score),local:[B,C,F,G,U,V].map(x=>x.length),n11,n13}
};
const I=Array.from({length:12},(_,u)=>[u%4,Math.floor(u/4)]).concat([[4,0]]);
console.log(probability(I,false),probability(I,true));
~~~

## The one-dimensional physical answer is also exact

For a primitive 13-term progression a,a+d,…,a+12d with a,d>0, its maximal clearance M is
```
M=1/2                        (d even),
M=1/2 − 3/(a+6d)              (d odd).
```
If d is even, a is odd and t=1/2 realizes the absolute upper bound. If d is odd, put m=a+6d. Since gcd(d,2m)=1, choose odd u and integer j with du−2mj=1. At t=u/(2m) the middle speed is exactly half-integral, and each progression step moves by 1/(2m) modulo one. The two ends realize the stated deficit.

For the upper bound, suppose there were a better phase and the proposed deficit δ₀=3/m is at most 1/4. Its thirteen phase representatives lie in one interval centered at 1/2 of radius δ<δ₀. All consecutive differences must be the same dt−j, since each lies strictly between −1/2 and 1/2. Thus its deficit is exactly |mt−l−1/2|+6|dt−j| for some integers l,j. By the triangle inequality and m>6d this expression is minimized (for those fixed l,j) at t₀=(l+1/2)/m. There it is 6|d(2l+1)−2mj|/(2m)≥3/m, since the integer inside the absolute value is odd. Contradiction. This covers d≥3 odd, and d=1 with a≥6. For the five remaining cases (d=1,a=1,…,5), an exact rational check of t=j/(v+w) over all speeds v,w (allow v=w) and 0≤t≤1/2 gives respectively a/(2a+12), the same formula. Completeness of this candidate set follows from a single active tent peak or an opposing-slope intersection at every positive local maximum (and direct boundary evaluation).

So a failed residue sieve and poor clearance are observably different even on a rigid progression: for example odd d≥3 yields clearance at least 1/2−3/19 far beyond the sieve threshold.

## Archived bridges

- [Marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5): retain the same marked cell across modular constraints. Here 12 literally needs a shared site rather than two separate hits.
- [Tilted moment trade](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138): a finite statistic can hide incompatibility until one keeps the full separated-pair data. The CRT bank here keeps a mask, not just its weight.
- [Ferrers seam rigidity](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff): a narrow window enforces a common unwrapped order. The physical AP proof uses the same literal restriction on successive differences.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) suggests separating compatibility of named observations from a marginal count.

This does not give an unrestricted Lonely Runner bound or a physical optimum for every two-dimensional index shape.
