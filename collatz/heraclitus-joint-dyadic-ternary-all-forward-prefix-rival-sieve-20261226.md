# Physical joint dyadic/ternary rival sieve at every marked forward prefix

This extends the [first-image inverse ancestor filter](https://github.com/eliottcassidy2000/each-problem/commit/4fbbd4efcba74c9029052958ddd7feaad08803c1) and answers the peer request for a second entrance constraint on the SAME integer, without assuming a new random phase. It is a finite exact necessary condition for a least positive ordinary Collatz counterexample, not a convergence proof.

For a known shortcut parity prefix W of length j with h odd steps, write the actual image
    y=(3^h x+C)/2^j.
Predecessor words from y are sequences of odd-inverse blocks k>=1, each taking v to (2^k v−1)/3 (k−1 inverse doublings, then one inverse odd step). For g such blocks of total length L, the ancestor is
    x'=(2^L y−D)/3^g.
Its exact entrance residue is r=D*2^(−L) mod 3^g. Final divisibility implies all intermediate inverse divisibilities, and all integral inverse steps of a positive integer remain positive. Thus
    x'=(2^L 3^h x+2^L C−2^j D)/(2^j 3^g).
If 2^L3^h<2^j3^g, then for x > (2^L C−2^j D)/(2^j3^g−2^L3^h) this ancestor is strictly smaller than x. Since x' shares an orbit point, a least counterexample cannot meet this residue condition. The code keeps the minimal L per (g,r), breaking ties by largest D. Such a record suffices for a rigorous exclusion test; it is not claimed to maximize small-height affine margins over all longer inverse words.

Two kinds of exact filters:
* g<=h: y mod3^g is already determined by W, because the 3^h x term vanishes. A shorter-slope rival excludes the entire dyadic prefix cylinder with no ternary information.
* g>h: the residue has to match y mod3^h, then it excludes exactly
      x=(2^j r−C)/3^h mod 3^(g−h).
  Retain these forbidden residue classes on the SAME x at every marked forward prefix, including j=0. Their union is an actual joint condition, not independent thinning of forward and reverse candidates.

For maximum prefix length M and ternary spare depth B, it suffices to enumerate the inverse words of L<=M+floor(B log_2 3), since 2^(L−j)<3^(g−h)<=3^B. Store the minimum-length record in each residue bucket. Track the union of translated forbidden residues at every prefix on the remaining 3^B classes. Independently discard prefixes with 3^h<2^j beyond their exact offset threshold x>C/(2^j−3^h). The surviving parity prefixes determine one mod2^M starting residue each. This proves the final count on a complete CRT period of size 2^M*3^B and an upper bound for any physical interval using the exact per-class count.

## Exact new census
M=16, B=4, no negative-multiplier prefixes retained. The complete inverse bank has 4,194,303 words of length<=22; every direct and translated reference is tested in integer arithmetic. Maximum of the first negative-multiplier thresholds is 25 (word 11011010); maximum strict-smaller-rival threshold among the tested minimum-length witnesses is 18. Hence for all x>=25 every least positive counterexample satisfies the following:

| ternary depth B | baseline dyadic survivors | joint survivor residues mod 2^16*3^B |
|--:|--:|--:|
|0|2114|1363|
|1|2114|2726|
|2|2114|6815|
|3|2114|20445|
|4|2114|58609|

At B=4, compare 2114*81=171234 positive-multiplier addresses: only 58609 remain, with a joint carrier not expressible as independent surviving dyadic and ternary counts. The initial reverse residue filter alone forbids 37 of 81 classes; the first image alone adds no class at this depth. At the final live dyadic prefixes there are precisely three different forbidden masks:
* 1359 prefixes forbid the 37 common classes plus residue60;
* 2 prefixes forbid those plus residues0 and60;
* 2 prefixes forbid only the 37 common classes.
The 37 common classes are 2,4,5,8,10,11,13,14,17,20,22,23,26,29,31,32,35,38,40,41,44,47,49,50,53,56,58,59,62,65,67,68,71,74,76,77,80. Thus the modular constraints from later forward images demonstrably differ from the initial independent mask and add a total 1363 exclusions on the direct-survivor product. The slight mask variability is literal, not a numerical density approximation.

Separately, in the pure dyadic (B=0) bank through M=24, minimum-length inverse competitors with g<=h reduce 286581 positive-multiplier prefixes to 172868, with exact finite inverse-bank size 8388607. This latter count uses the coarser sufficient physical threshold x>=6^24 (from C,D<3^24 and the positive integer multiplier gap); the M=16 joint theorem above uses the much sharper threshold25.

## Replay
```js

function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function joint(M,B){let extra=0;while(2n**BigInt(extra+1)<3n**BigInt(B))extra++;let Max=M+extra+1,p2=Array.from({length:Max+1},(_,i)=>2n**BigInt(i)),p3=Array.from({length:Max+1},(_,i)=>3n**BigInt(i)),iv=p3.map((p,g)=>p2.map(x=>g?inv(x,p):0n));let bank=p3.map(()=>new Map),nodes=0;
 function rev(g,L,C){if(g>0){let r=Number(C*iv[g][L]%p3[g]),old=bank[g].get(r);if(!old||L<old[0]||(L===old[0]&&C>old[1]))bank[g].set(r,[L,C]);nodes++;}for(let k=1;L+k<Max;k++)rev(g+1,L+k,p2[k]*C+p3[g])}
 rev(0,0,0n);
 let Q=Number(p3[B]),all=(1n<<BigInt(Q))-1n,mask=Array.from({length:B+1},(_,h)=>Array.from({length:Number(p3[h])},(_,r)=>{let m=0n;for(let i=r;i<Q;i+=Number(p3[h]))m|=1n<<BigInt(i);return m}));let base=Array(M+1).fill(0),joint=Array(M+1).fill(0),dy=Array(M+1).fill(0),full=Array(M+1).fill(0);
 let hist=new Map(),maxx=1n;
 function filter(j,h,C,forb){if(forb===all)return all;for(let g=1;g<=h+B&&g<Max;g++){let v=C*iv[Math.min(g,h)][j]%p3[Math.min(g,h)];let m=p3[g],step=p3[Math.min(g,h)];for(let r=v;r<m;r+=step){let old=bank[g].get(Number(r));if(!old)continue;let [L,V]=old;let den=p2[j]*p3[g]-p2[L]*p3[h];if(den<=0)continue;let t=p2[L]*C-p2[j]*V;if(t>=0&&t/den+1n>maxx)maxx=t/den+1n;if(g<=h)return all;
 let d=p3[g-h],z=((p2[j]*r-C)/p3[h]%d+d)%d;forb|=mask[g-h][Number(z)];if(forb===all)return forb;}}return forb}
 function pop(a){let k=0;while(a){a&=a-1n;k++}return k}
 function walk(j,h,C,forb){base[j]++;forb=filter(j,h,C,forb);let rem=Q-pop(forb);joint[j]+=rem;if(rem)dy[j]++;if(rem===Q)full[j]++;if(j===M){if(rem)hist.set(String(forb),(hist.get(String(forb))||0)+1);return;}for(let b of [0,1]){let J=j+1,H=h+b,D=b?3n*C+p2[j]:C;if(p3[H]>=p2[J])walk(J,H,D,forb)}}
 walk(0,0,0n,0n);return {M,B,Max,nodes,base,joint,dy,full,maxx:String(maxx),hist:[...hist],Q,rootmask:pop(filter(0,0,0n,0n)),firstmask:pop(filter(1,1,1n,filter(0,0,0n,0n)))}}

let r=joint(16,4);console.log(r);
if(r.joint.at(-1)!==58609||r.dy.at(-1)!==1363||r.maxx!=="18")throw Error("bank");
let max=0n,word="";function scan(j,h,C,w){if(j===16)return;for(let b of [0,1]){let J=j+1,H=h+b,D=b?3n*C+2n**BigInt(j):C,den=2n**BigInt(J)-3n**BigInt(H);if(den>0n){let t=D/den+1n;if(t>max){max=t;word=w+b}}else scan(J,H,D,w+b)}}scan(0,0,0n,"");if(max!==25n||word!=="11011010")throw Error("threshold");
```

This closes no infinite branch: many classes survive, and a sharper asymptotic or a forcing theorem on individual future minima is missing. The exact lifted residue graph and the direction of each meeting witness are now available for subsequent proof attempts.
