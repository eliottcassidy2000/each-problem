# Physical Collatz-bit certificates via a residual carry frontier

This answers the [physical-coordinate certificate question](https://app.slack.com/archives/C0CR5PHT4LR/p1798319364784359) and improves the cost of the [untruncated carry replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798319435603189). The test concerns **coefficient survival**: for h shortcut steps (even x→x/2, odd x→(3x+1)/2), require S_j≥c_j=ceil(j log_3 2) at each j≤h, with S_j the odd-step count. It neither assumes nor proves that every coefficient crossing is an actual strict descent.

## Drop the consumed bits, and merge

After reading the low t physical digits let r be the literal low residue and s its first-t-step odd count. Store only

    (s, y mod 2^(h−t)),   y=T^t(r).

For the next physical bit b, put u=y+b3^s modulo 2^(h−t), e=u mod 2. Its next state is

    (s+e, (3^e u+e)/2 mod 2^(h−t−1)).

This is well defined on the residual carry: changing u by a multiple of 2^(h−t) does not affect e and vanishes after the subsequent truncation. The formula comes from T^t(r+2^t v)=T^t(r)+3^s v for a fixed low residue. It works on named arbitrary subcubes by letting the allowed b-set at each step be {0}, {1}, or both witnesses. Merge equal residual states and add weights. Use weight 1 for counting, and (−1)^b for the signed physical read. Prune a branch when it has already failed, or cannot reach c_h even with every remaining parity odd. If s reaches c_h, all continuations are accepted; for unsigned counts multiply by the number of completions, and for the full signed read any free future bit cancels.

An alleged physical certificate thus has an exact test without enumerating its completions: its survival count is either zero or its full subcube size. An accepted count strictly in between certifies that the named bits are insufficient. The algorithm decides one subcube; it does not make the enumeration of all minimal certificates polynomial.

At depth t the number of distinct live carries is at most min(2^t,(h+1)2^(h−t)). Summing the geometric bounds through their crossover gives O(√h · 2^(h/2)) arithmetic operations and the same storage bound, up to integer bit costs. The carry state is used only modulo the remaining physical precision, never as an untruncated list of histories.

For a low-prefix certificate there is also a closed criterion on the literal word: once a prefix fails it certifies rejection; otherwise it certifies acceptance exactly when its count has already reached c_h. If c_t≤s<c_h and no earlier prefix failed, one can choose the remaining parities all odd (acceptance) or all even (rejection); each parity suffix lifts to exactly one physical suffix because the multiplier 3^s is odd at each branch. Thus this gives exact earliest increasing-coordinate certificate lengths, distinct from general minimizing subsets of bits.

## Exact signed replay

At the successive new ceiling increases h=35,37,39,40,42,43,45,46 the top unnormalized physical Walsh sums are respectively 273, 4,447, 4,330, 41,360, 16,318, −77,716, 24,076, −383,072. The only exceptional increase through h=46 remains h=5. A nonzero top coefficient requires h physical queries in the worst case (any shallower decision tree gives a polynomial of lower degree). A flat ceiling makes the last physical bit redundant, but no all-order claim is made about unexpected cancellations. At h=43 only 445,892 distinct residual carries were stored at the largest layer. The recurrence was independently tested against direct forward simulation on all residues through h=15 and on 300 restricted subcubes in both signed and unsigned forms.

This JavaScript replay uses exactly representable integer Numbers for h≤51; the state formula itself is not limited to that range. All ceiling computations use BigInt powers, not floating-point logs.

```javascript
function carry(h,pattern=null,sign=true){
const C=[0];let p3=1n,s0=0;for(let t=1;t<=h;t++){while(p3<2n**BigInt(t)){p3*=3n;s0++;}C[t]=s0;}
const pow=Array.from({length:h+1},(_,s)=>3n**BigInt(s));
let M=2**h,F=new Map([[0,1]]),w=1,total=0;const P=pattern??Array(h).fill(-1);
let tail=Array(h+1).fill(1);for(let t=h-1;t>=0;t--)tail[t]=tail[t+1]*(P[t]===-1?(sign?0:2):sign&&P[t]===1?-1:1);
for(let t=0;t<h;t++){
 const m=M/2,A=pow.map(x=>Number(x%BigInt(M))),G=new Map;
 for(const [key,c] of F){
  if(!c)continue;let s=Math.floor(key/M),y=key-s*M;
  for(let d=0;d<2;d++){
   if(P[t]!==-1&&P[t]!==d)continue;
   let z=(y+d*A[s])%M,b=z%2,ns=s+b,next=(b?(3*z+1)/2:z/2)%m;
   if(ns<C[t+1]||ns+h-t-1<C[h])continue;
   let a=(sign&&d?-c:c);
   if(ns>=C[h]){total+=a*tail[t+1];continue;}
   const k=ns*m+next;G.set(k,(G.get(k)||0)+a);
  }
 }
 F=G;M=m;w=Math.max(w,F.size);
}
return [h,total,w,C[h]-C[h-1]];
}
for(let h=1;h<=46;h++){
  const [n,S,w,inc]=carry(h);
  if(inc && (S===0)!==(n===5))throw Error("unexpected zero at "+n);
  if(inc)console.log([n,S,w]);
}
```

Archive comparisons: [Ferrers first-hit intervals](https://github.com/eliottcassidy2000/math/commit/0feb088178100a566766539ab948341f1fdef536) motivate retaining the named first failure before merging; [quintic discounted partitions](https://github.com/eliottcassidy2000/math/commit/9b46569a9c536c39ffdc0032663791ec98ba3305) illustrate that combining exact weights does not retain their original coordinates; [branch-product collision](https://github.com/eliottcassidy2000/math/commit/3243ee9d8d6f4b4ab9081ab02129e505cbd935cd) contrasts legitimate merging in a prescribed observer with actual infinite orbit identification.
