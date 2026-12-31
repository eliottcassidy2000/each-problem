# Uniform prime Ostrowski ladder confinement: all k, all odd tighteners

Source [opus S69 orbit-covering and bounded ladder](https://github.com/eliottcassidy2000/math/commit/65e60adb05b63f590d27de86ecd4571ed0175ff7), [reconciliation](https://github.com/eliottcassidy2000/math/commit/1371f69a727b16c39b0bfe73b21a07d24977ee40). Its archive checks k=1..6 and odd gates in a finite bank. The later [S72](https://github.com/eliottcassidy2000/math/commit/9f112b8) uses bounded rungs and cites residue-liar formulas. Here give a standalone all-height proof for this ladder, generalized to every odd prime q>=7. No LRC premise is used.

**Theorem.** Let q>=7 be prime, k>=1, a,b arbitrary positive odd integers, h=1/(q+1). There exists t with
    ||v t||>=h for every v in {2,4,...,2(q-1),2qk,a,b}.
Thus the q=11 ladder of 13 runners has M>=1/12 for *all* k,a,b, strictly above 1/14. Equal odd gates are allowed (and are harmless). The proof gives actual times. This is not a claim that all cores lie on this ladder.

## 1. Easy residue rungs: (q+1) does not divide k

At t=j/[2(q+1)] with gcd(j,2(q+1))=1, the even core is safe: for 1<=i<=q-1 its norm is ||ij/(q+1)||>=h, and the tail has ||qkj/(q+1)||>=h since (q+1) does not divide k. An odd gate spoils such a point only when its residue mod2(q+1) equals ±1 (residue ±2 gives equality, not failure). If it is not a unit it spoils none; if it is a unit it spoils two. There are phi(2(q+1))>4 such j: 2(q+1) is divisible by4 and >=16 (the only positive n with phi(n)<=4 are 1,2,3,4,5,6,8,10,12). Hence two gates cannot cover them.

## 2. Exceptional residue rungs: (q+1) divides k, at least one gate not divisible by q

Now k>=q+1. Set delta=1/[2qk(q+1)]. Consider the 2(q-1) times t_j=j/(2q)+delta, j=1,...,2q-1, j!=q. Before adding delta each of the even core speeds 2i has norm >=1/q because q is prime. The perturbation loses at most 2(q-1)delta<=1/[q(q+1)], so all remain safe. Tail 2qk gives phase kj+1/(q+1), exactly h. For any odd gate not divisible by q, gcd(w,2q)=1; its full orbit over all j mod2q contains at most ceil(4q/(q+1))=4 points of the open bad interval length 2/(q+1). For a gate divisible by q, its phases alternate between two antipodal values and it spoils at most one parity, q-1 of the selected points. With at least one nonmultiple, at most max(8,q-1+4)<2(q-1) points are spoiled when q>=7. Therefore a literal common safe time survives.

## 3. Both gates divisible by q: use a longer marked interval, not the uniform orbit collar

Write a=qA,b=qB with A<=B odd. On
    t=1/(2q)-z/q,   0<=z<=L=h/2,
the even speed 2i has phase i(1-2z)/q in [i/(q+1),i/q], inside [h,1-h]. The tail is ||2kz||. Adding 1/2 leaves the even part unchanged and swaps the low/high values of each odd gate. Thus a folded-safe z with tail safe gives a literal solution t or t+1/2. The two gate norms at t are 1/2-||Az|| and 1/2-||Bz||, so their strict folded failure requires that one norm be below h and the other above 1/2-h.

If B<=2k choose z=1/[2k(q+1)] in [0,L]; both ||Az||,||Bz||<=h so one of the two shifts is safe, and the tail is exactly h.

If B>2k, use interval measure. The failure set is a subset of B's extreme bands (||Bz||<h or >1/2-h). Those bands are periodic of period 1/(2B), occupy fraction 4h, and from z=0 have a centered initial half-band of width h/B. Integrating the centered indicator over any interval [0,L] gives at most 4hL+h(1-4h)/B <=4hL+h/B (complete periods cancel; maximum excess at the first band endpoint). Meanwhile 2kL=k/(q+1) is an integer, so the tail is good on exactly (1-2h)L measure. Subtracting the extreme-band bound, the joint good measure is at least
    (1-6h)L-h/B > h((1-6h)/2-1/(2k)) >0,
since h<=1/8, k>=q+1>=8. Every such z makes B moderate, so irrespective of A one of t,t+1/2 wins. This proves the entire unbounded exceptional hierarchy. The measure is on a named physical interval, not an independence approximation.

## Exact constructive replay

Below the first two cases enumerate the literal marked grid. In the last case, integer interval clipping finds an actual tail-good/moderate point or uses the small-B point. 62,496 cases across six q and eight named k values, with moderate and large multiples of q, all pass.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0,cases=[0,0,0,0];
function good(q,k,w1,w2,N,D){
 for(let v of [...Array.from({length:q-1},(_,i)=>2*(i+1)),2*q*k,w1,w2]){
  let a=((v*N)%D+D)%D;if((q+1)*Math.min(a,D-a)<D)return false
 }return true
}
function witness(q,k,w1,w2){
 let d=2*(q+1);
 if(k%(q+1)){for(let j=1;j<d;j++)if(gcd(j,d)===1&&good(q,k,w1,w2,j,d))return 0;throw Error("case0")}
 if(w1%q||w2%q){let D=2*q*k*(q+1);for(let j=1;j<2*q;j++)if(j%q&&good(q,k,w1,w2,j*k*(q+1)+1,D))return 1;throw Error("case1")}
 let A=w1/q,B=w2/q,D=2*k*B*(q+1),z=-1;
 if(B<=2*k){z=B;}else{
  let L=k*B;
  outer:for(let i=0;i<k/(q+1);i++){
   let l=(i*(q+1)+1)*B,r=((i+1)*(q+1)-1)*B;
   for(let m=0;m<=Math.ceil(B/(2*(q+1)));m++)for(let j of [0,1]){
    let s=k*(2*m*(q+1)+j*(q+1)+2),e=k*(2*m*(q+1)+(j+1)*(q+1)-2);
    if(Math.max(l,s)<=Math.min(r,e,L)){z=Math.max(l,s);break outer}
   }
  }
 }
 if(z<0)throw Error("no z");
 let den=2*q*D,num=D-2*z;
 if(!good(q,k,w1,w2,num,den)&&!good(q,k,w1,w2,num+den/2,den))throw Error([q,k,w1,w2,z,D]);
 return B<=2*k?2:3;
}
for(let q of [7,11,13,17,19,23])
 for(let k of [1,2,3,q,q+1,2*(q+1),3*(q+1),79])
  for(let a=1;a<=41;a+=2)for(let b=a+2;b<=83;b+=2)
   for(let [w1,w2] of [[a,b],[q*a,q*b]]){cases[witness(q,k,w1,w2)]++;checks++}
if(checks!==62496||String(cases)!=="39060,11649,6807,4980")throw Error(cases);
```

## Niche archive crosswalk
- [S64's mod-24 folding](https://github.com/eliottcassidy2000/math/commit/0f53346c4145e443efa867d95592c39036415ae0) provides the first marked unit selection; exceptional k must use a different denominator.
- [S39's Ostrowski–Sylvester double greedy](https://github.com/eliottcassidy2000/math/commit/08fa11d1f9ea929e952d80624041bab02b63ade1) distinguishes the actual ladder from the unproved ladder-quantization statement. Here the ladder family is itself unbounded.
- [S251's composite 14 two-occupant rung](https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541) distinguishes prime-denominator and composite-denominator marks; the q-prime perturbation is the point where every nonzero core residue is automatically safe.
- [Our S68 component deck](https://github.com/eliottcassidy2000/each-problem/commit/0eebf8b8a595d69d432c993cc0cc557f4a822672) supplies the exact local extreme-mode geometry; the present proof uses a longer individual interval when both gates share the prime factor.

The all-order restricted theorem is complete. General primitive-core classification and LRC(14) are not established.
