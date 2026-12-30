# Low 17-rail exits: mixed-phase second and third contact thresholds

This sharpens the sufficient dyadic exit guard of [cross-cycle exit masks](./seventeen-cross-cycle-dyadic-exit-mask.md), commit 3a978e3367b98d53dcd3bf5d08bc016486e09b5e, on **low first exit exponents a=2,3,4 only**. The separate high-exit theorem [exact threshold five](https://github.com/eliottcassidy2000/each-problem/commit/d7718d29) already settles a>=5. Here L>=3 and q positive odd, x=2^{11L+1}q−17, with L repetitions of the seven-cycle exponent word followed by a forced exit. The new feature is allowing another ending phase of the *same* cycle as well as phases5 or7, keeping the exact cyclic prefix cost.

## 1. Literal table of physical contacts

Following the corridor from phase17, let a,b,c be successive actual accelerated exponents. The original reference begins −17. An exit from phase φ with periodic next exponent a_ref and next magnitude n creates −n/2^{a−a_ref} if a>a_ref; subsequent exponents update H→3H+2^E and E→E+b. Equal final pairs (H,E) are exact rational reference contacts. The alternative may end its periodic corridor at a different phase φ; choose its initial phase to end at φ after the required number J'=7L+t−t' of steps, aligning total forward length t+7L. This is possible on each actual negative cycle. The alternative total exponent is

    K' = periodic_cost(φ,J') + E + a_ref,

where E+1 is the actual tail cost. Let Δ=11L−periodic_cost(φ,J')+1−a_ref. If Δ>=1, the actual lifted root x' at that common terminal satisfies x'+p'=2^{−Δ}(x+17), where p' is its negative reference start magnitude. Integrality and positivity follow from exact terminal congruence as in the companion. Here p'<=91 and x is large, so Δ>=1 implies x'<x.

Each row below supplies a sufficient trigger. The alternative tail is in forward order and uses the noted ending phase of its periodic prefix. The final column is the exact saving at L=3. For the 5–7 cycle this saving cannot decrease at larger L (seven more periodic edges add either10 or11 to its cost, whereas the original adds11); for the seven-cycle itself it is constant. Increasing the last exponent of a row on both sides preserves H and increases E equally, so the same saving applies throughout the stated inequality.

    actual tail    alt phase    alternate tail             saving at L=3
    (2,5)           5          (3,2,1,1)                         4
    (3,7)          25          (6,2,1,1)                         2
    (4,5)           7          (4,1,2,1,1,1)                     7

    (2,1,7)         5          (2,1,4,1,1,1)                     6
    (2,2,5)         7          (4,1,1,2,1,1)                     5
    (2,3,3)         7          (3,1,2,2,1)                       4
    (2,4,5)         5          (3,1,2,2,1,1,1)                   7

    (3,1,9)         5          (2,1,1,2,4,2,1)                   7
    (3,2,5)         5          (2,1,1,5,1)                       4
    (3,3,7)        91          (6,1,2,4,1,1,1)                   4
    (3,4,5)         5          (2,1,2,3,2,1,1)                   7
    (3,5,3)         7          (3,2,1,1,4,1)                     5
    (3,6,1)         5          (4,2,1,3)                         3

    (4,1,7)        17          (2,4,3,1,1,1)                     3
    (4,2,5)         5          (3,1,2,1,3,1)                     6
    (4,3,3)         5          (2,2,1,4,1)                       4
    (4,4,1)         5          (3,2,1,3)                         3

Thus any minimum owner on the rising17 rail must obey:

- first exit a=2: b<=4, then c<(7,5,3,5)[b];
- first exit a=3: b<=6, then c<(9,5,7,5,3,1)[b];
- first exit a=4: b<=4, then c<(7,5,3,1)[b].

The tuples use 1-based indexing. The last entries1 for a=3,b=6 and a=4,b=4 mean those first-two pairs cannot survive *any* following exponent. These are sufficient exclusions, not a claim of complete owner classification on the remaining prefixes. Notably the new second guard a=3,b>=7 comes from phase25 of the same seven-cycle, not the 5 rail. The third guard a=3,b=3,c>=7 uses phase91; a=4,b=1,c>=7 uses phase17 with a longer tail.

## 2. Disjoint mass

Normalize Haar measure over odd q, so the forced first exit has probability 2^{1-a} and each later exponent b,c has geometric mass2^{-b},2^{-c} conditional on its exact prefix cylinder. The high a>=5 theorem covers 1/8. The three second guards b>=5,7,5 have disjoint total mass 45056/2^20. The third guards inside their surviving second windows add disjoint mass 58368/2^20. Overall these short exit tests certify

    (131072+45056+58368)/2^20 = 234496/2^20 = 229/1024

of odd-q addresses. The new low-exit contribution is 103424/2^20=101/1024, separate from the earlier high-exit theorem. This is also an exact fraction on every complete dyadic period large enough to determine these prefixes. It is not the ternary collar measure.

## 3. Exact replay of the table

```js
const cycles=[{v:[5,7],a:[1,2]},{v:[17,25,37,55,41,61,91],a:[1,1,1,2,1,1,4]}];
const rows=[
 [[2,5],5,[3,2,1,1],4],[[3,7],25,[6,2,1,1],2],[[4,5],7,[4,1,2,1,1,1],7],
 [[2,1,7],5,[2,1,4,1,1,1],6],[[2,2,5],7,[4,1,1,2,1,1],5],
 [[2,3,3],7,[3,1,2,2,1],4],[[2,4,5],5,[3,1,2,2,1,1,1],7],
 [[3,1,9],5,[2,1,1,2,4,2,1],7],[[3,2,5],5,[2,1,1,5,1],4],
 [[3,3,7],91,[6,1,2,4,1,1,1],4],[[3,4,5],5,[2,1,2,3,2,1,1],7],
 [[3,5,3],7,[3,2,1,1,4,1],5],[[3,6,1],5,[4,2,1,3],3],
 [[4,1,7],17,[2,4,3,1,1,1],3],[[4,2,5],5,[3,1,2,1,3,1],6],
 [[4,3,3],5,[2,2,1,4,1],4],[[4,4,1],5,[3,2,1,3],3]
];
function phase(p){let C=cycles.find(C=>C.v.includes(p)),i=C.v.indexOf(p);return {C,i}}
function tail(p,w){
 let {C,i}=phase(p), E=w[0]-C.a[i],H=-C.v[(i+1)%C.v.length];
 if(E<1)throw Error("overshoot");
 for(let a of w.slice(1)){H=3*H+2**E;E+=a;}
 return [H,E];
}
function cost(p,J){
 let {C,i}=phase(p),A=C.a,P=A.length;
 let S=Math.floor(J/P)*A.reduce((s,a)=>s+a,0);
 for(let j=1;j<=J%P;j++)S+=A[(i-j+P)%P];
 return S;
}
for(let [w,p,v,d]of rows){
 if(tail(17,w).join()!==tail(p,v).join())throw Error("contact");
 let J=21+w.length-v.length,ar=phase(p).C.a[phase(p).i];
 if(J<0||33-cost(p,J)+1-ar!==d)throw Error("saving");
}
let M=2**20,low=0,tab=[[2,[7,5,3,5]],[3,[9,5,7,5,3,1]],[4,[7,5,3,1]]];
for(let[a,B]of tab){
 low+=M*2**(1-a)*2**(-B.length);
 for(let i=0;i<B.length;i++)low+=M*2**(1-a)*2**(-i-1)*2**(1-B[i]);
}
if(low!==103424||M/8+low!==234496)throw Error("mass");
console.log(rows.length,low,M/8+low);
```

All table contacts are explicit finite equalities; they do not depend on completeness of the search used to discover them. This low-exit result is different from the high-exit switch and the ternary inverse collar. Remaining exit patterns are not classified, and no claim about unrestricted convergence follows.
