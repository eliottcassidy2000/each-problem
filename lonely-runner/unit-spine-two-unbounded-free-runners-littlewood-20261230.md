# Eight canonical unit labels admit one or two completely unbounded extra runners (s579)

Transfer 1866, [archived s579 apex-lift certificate site](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-931-from-opus-2026-06-02-codex-s579-apex-lift-certific.md). The original S578/S579 audit considered bounded same-shell representatives through 81 and checked full quotient covers. We remove the quotient-cover condition, the same-shell restriction, and the height bound on up to two of the thirteen moving speeds.

Let U={1,2,4,5,7,8,10,11,13}, S=U without any one chosen label s. Let δ=1/14. Then every bank of either form below has a time at which all thirteen runners have clearance at least δ:

* S, any four distinct multiples of 3 in [3,42], and one arbitrary positive integer L distinct from the other twelve speeds;
* S, any three distinct multiples of 3 in [3,42], and two arbitrary distinct positive integers L,M disjoint from the other eleven speeds.

This is an unbounded theorem on the indicated speed families. No residue class on L,M is imposed.

## 1. The gap and measure escape

For a finite fixed core C, write G for one positive open strictly safe component of length g. A runner L has disjoint closed danger arcs each of length 2δ/L=1/(7L). If g>1/(7L), the connected interval cannot be covered by these closed danger arcs. In particular there is an open joint safe witness.

For two added runners, the intersection of one closed danger family with G has measure at most (1/7)g+1/(7L): split a length-g interval into whole periods of length1/L and a remainder shorter than a period. Each complete period has danger fraction1/7, and the remainder has danger measure ≤1/(7L). The analogous estimate for M gives strict joint safe mass at least
    (5/7)g−1/(7L)−1/(7M),
which is positive when 5g>1/L+1/M. Endpoints have measure zero.

## 2. One arbitrary runner

There are 9*C(14,4)=9009 fixed cores. Exact interval union shows each has a strict-safe gap of length at least 5/1848. Equality occurs precisely for (omission; slack) = (10;3,9,12,30),(4;3,9,12,42),(4;3,12,18,42). Since 1/(7·53)<5/1848, every L≥53 passes by the escape lemma.

For 1≤L≤52 distinct from the twelve core speeds, exact closed-safe gap checking gives 360,360 cases, zero failures. This includes singleton core witnesses: merge open bad intervals only when their interiors strictly overlap, retaining touching endpoints. For each closed safe component [a,b], the extra runner passes somewhere iff at least one endpoint has distance≥δ or the nearest integers of L a and L b differ. If both endpoints have distance<δ and the same nearest integer, the entire segment lies in that one open bad interval; if different nearest integers, continuity crosses a safe region. This criterion is exact even on singleton components.

## 3. Two arbitrary runners

There are 9*C(14,3)=3276 fixed eleven-speed cores. The minimum of their largest strict-safe gaps is 13/2772, attained precisely at (4;3,18,42). Hence when L,M≥86,
    5·13/2772 > 2/86 ≥ 1/L+1/M,
so the two-runner measure escape applies.

Otherwise name the smaller runner L≤85. Intersect the eleven-core closed safe gaps with every closed safe band [(14k+1)/(14L),(14k+13)/(14L)] of L. This partitions its twelve-speed closed safe set exactly. Across all 242,424 choices of cores and distinct L≤85, the minimum largest positive gap is 9/3920, attained precisely at (10;3,9,12,L=40). Thus any M≥63 escapes, because 1/(7·63)<9/3920.

The only remaining case, with L<M, has both ≤62. Use the exact endpoint/nearest-integer criterion on the twelve-speed gaps constructed above. Across all 4,176,900 distinct unordered extra pairs and cores, zero failures. This establishes the theorem with no upper bound on either free speed. The finite small-height witnesses are closed and may be isolated; the escape arguments guarantee strict positive witnesses for the tails.

## 4. Exact replay (JavaScript; no floating tolerances)

All comparisons use integer cross products. Every input endpoint denominator is ≤14·85, so all relevant products of denominators (including gap differences) are below 2^53. Integer division is used only for floors of ratios with small exact integer numerator and denominator; none can round across an integer boundary. 
```javascript
const U=[1,2,4,5,7,8,10,11,13];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function frac(a,b){let g=gcd(a,b);return[a/g,b/g]}
function gaps(V){
 let I=[];
 for(let v of V)for(let k=0;k<=v;k++)
   I.push([k===0?[0,1]:[14*k-1,14*v],
           k===v?[1,1]:[14*k+1,14*v]]);
 I.sort((x,y)=>cmp(x[0],y[0]));
 let end=I[0][1],G=[];
 for(let z=1;z<I.length;z++){
  let [a,b]=I[z];
  if(cmp(a,end)>=0)G.push([end,a]); // touching leaves a singleton
  if(cmp(b,end)>0)end=b;
 }
 return G.filter(([a,b])=>a[0]>0&&b[0]<b[1]);
}
function intersect(G,L){
 let out=[];
 for(let [a,b] of G)
  for(let k=Math.floor(a[0]*L/a[1]);k<=Math.floor(b[0]*L/b[1]);k++){
   let lo=[14*k+1,14*L],hi=[14*k+13,14*L];
   if(cmp(a,lo)>0)lo=a;if(cmp(b,hi)<0)hi=b;
   if(cmp(lo,hi)<=0)out.push([lo,hi]);
  }
 return out;
}
function maxgap(G){
 let m=[0,1];
 for(let [a,b] of G){let z=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];
 if(cmp(z,m)>0)m=frac(...z);}
 return m;
}
function phase(L,[a,b]){
 let N=L*a,j=Math.floor((2*N+b)/(2*b));
 return [14*Math.abs(N-j*b)>=b,j];
}
function pass(L,[a,b]){
 let [x,i]=phase(L,a),[y,j]=phase(L,b);
 return x||y||i!==j;
}
function assert(c){if(!c)throw Error('certificate failed')}
let cores1=0,count1=0,cores2=0,count2=0,count3=0;
let min1=[1,1],min2=[1,1],min3=[1,1];
for(let s of U)
 for(let a=3;a<=42;a+=3)
  for(let b=a+3;b<=42;b+=3)
   for(let c=b+3;c<=42;c+=3){
    let V=U.filter(v=>v!==s).concat([a,b,c]),G=gaps(V);
    cores2++;let g=maxgap(G);if(cmp(g,min2)<0)min2=g;
    for(let d=c+3;d<=42;d+=3){
     let V1=V.concat(d),G1=gaps(V1);cores1++;
     let h=maxgap(G1);if(cmp(h,min1)<0)min1=h;
     for(let L=1;L<=52;L++)if(!V1.includes(L)){
      count1++;assert(G1.some(x=>pass(L,x)));
     }
    }
    for(let L=1;L<=85;L++)if(!V.includes(L)){
     let H=intersect(G,L),h=maxgap(H);count2++;
     if(cmp(h,min3)<0)min3=h;
     for(let M=L+1;M<=62;M++)if(!V.includes(M)){
      count3++;assert(H.some(x=>pass(M,x)));
     }
    }
   }
assert(cores1===9009&&count1===360360&&cores2===3276&&
       count2===242424&&count3===4176900);
assert(cmp(min1,[5,1848])===0&&cmp(min2,[13,2772])===0&&cmp(min3,[9,3920])===0);
```

The complete finite work is independently reproducible; no sampling or statistical assumption enters the escape. Three links: [original one-shell exchange code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_n14_unit_spine_exchange_s578.py), [canonical forward interval repair](https://github.com/eliottcassidy2000/each-problem/commit/3a3f5060e791039b01b2639cadb7859c026e829c), [exact gap-versus-mass lift](https://github.com/eliottcassidy2000/abstract-structures/commit/3e0eed42b1a5ccc00080b3d3b3aeef7f01f9e7fd). Other unit representatives still fixed; arbitrary additional slack and all-shell lifts are not covered by this theorem. No unrestricted LRC conclusion.
