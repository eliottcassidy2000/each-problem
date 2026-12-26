# Paired-word ternary carry compiler and two genuinely new depth-four longer-rival cylinders

The [online proportional-depth DAG](https://github.com/eliottcassidy2000/each-problem/commit/8c807d696363dc9dce9dc1f1ad93ddeccde3cc40) retains earliest receipt thresholds. Here we compile the separate longer-rival clock directly between two literal parity words, rather than retaining every discarded alternative suffix. We use the seminar's B=23 word and its depth-two longer-rival example as seed. No unrestricted descent is asserted.

Let a shortcut parity word w of length B with a ones have increasing odd positions u_1,…,u_a, indexed from 0. Its affine map is (3^a n+C_w)/2^B, C_w=Σ_i 3^(a−i)2^u_i. Another word v of length B+d with a+h ones has odd positions v_1,…,v_(a+h). Exact common endpoint requires
```
3^(a+h) m = 2^d 3^a n + 2^d C_w − C_v.
```
Hence C_v≡2^d C_w mod 3^a, and, with the integer D=(2^d C_w−C_v)/3^a, m=(2^d n+D)/3^h. Conversely fix the unique binary residue n≡n_w mod 2^B. The unique additional ternary congruence 2^d n≡−D mod 3^h yields one complete CRT cylinder. For every such n with positive m, the full rival word is legal: its affine expression equals the integer endpoint, so m is the unique parity residue mod 2^(B+d) (the multiplier 3^(a+h) is odd). Each legal word has exactly one residue by the usual parity induction, equivalently its final affine numerator is divisible by the prescribed power of two.

## Least-ternary-digit carry

Read the last a odd positions of v in reverse, paired with the last-to-first odd positions of w. Start c=0. At each step replace c by
```
(c + 2^v_j − 2^(d+u_i))/3
```
only if the numerator is divisible by 3. This condition is necessary and sufficient through all a steps, because each next unprocessed term has one additional power of 3. For each pair step, the target residue 2^(d+u_i)−c modulo 3 must be a unit. If zero, kill the branch. If 1 or 2, the parity of v_j is uniquely prescribed; choose only decreasing odd positions of that parity, reserving space for the extra h early positions. At the end D is minus the final carry minus the affine constant of the h early odds (in their original positions). This is a direct paired compiler, not a scan of all 2^(B+d) words. It need not have polynomial state complexity when h or B grows. It is complementary to the O_h(B) suffix-start carry enumeration: that scans δ per forward word, whereas this scans only arithmetically compatible positions and can return all exact rival words.

For positive seed x, a word has all prefixes strictly above x for arbitrarily large x iff each nonempty prefix satisfies 3^(#ones)>2^(length). These integers cannot tie at positive length. This criterion actually implies ascent for every positive legal seed, since affine constants are nonnegative. For d< h log₂3, m<n is a sharp lower-bound inequality on n. Finally, opposite last shortcut parities ensure distinct incoming predecessors at the common endpoint; to test any earlier common site compare the two affine prefix values (after replacing m by its formula). Each pair yields either identical affine forms, no intersection, or a single rational n. This finite test establishes first meeting throughout a full CRT cylinder, not just on a representative.

## A complete small paired bank for the pinned B=23 word

w=11110110110010110101101, a=15, C_w=42682267. The table enumerates all compatible v with h≤5 and h≤d<h log₂3, not just those from a decision DAG. Ascent means no asymptotic downward prefix on v. Fresh means additionally opposite last bit. Column 'nodes' counts recursive suffix states, not all prefixes of both words.

|h|d|nodes|suffix patterns|pairs|ascent|fresh|
|--:|--:|--:|--:|--:|--:|--:|
|1|1|119|1|1|1|0|
|2|2|119|1|1|1|0|
|2|3|177|3|5|3|1|
|3|3|119|1|1|1|0|
|3|4|177|3|6|4|1|
|4|4|119|1|1|1|0|
|4|5|177|3|7|5|1|
|4|6|263|5|27|11|4|
|5|5|119|1|1|1|0|
|5|6|177|3|8|6|1|
|5|7|263|5|35|17|5|

For h=2,d=3 the published example is reproduced: v=11101011111111011100001100, D=7, n residue 1037423 mod 2^23 and 7 mod9, first representative 9426031. The 15 successive signed carries are -8388608, -4194304, -2752512, -1245184, -491520, -204800, -77824, -26624, -9216, -3072, -1024, -320, -96, -32, -12. The two early ones contribute 5 and the last carry is -12, giving D=7.

But the full bank gives **two new depth-four cylinders outside that mod-9 class**, neither covered by any fresh ascent pair in this cost range with h≤3. Both have h=4,d=6 and n≡1037423 mod 2^23:
- n≡49 mod81: v=11101101011111111011100001100, m=(64n+23)/81. Least CRT representative n=261084271, m=206288807, exact first common endpoint 446590658 at lengths 23 and 29.
- n≡59 mod81: v=11110101011111111011100001100, m=(64n+31)/81. Least representative n=277861487, m=219544879, endpoint 475288472 at lengths 23 and 29.

Both periods are 679477248. These are real positive integer pairs; their entire CRT progressions with n>0 satisfy m<n and both words remain above their own start until meeting. Across all earlier prefix pairs the only positive integer solution of the affine equalities is n=7 (three pairs in the first chart and two in the second), which is outside both cylinders. There are no identically equal earlier affine pairs. This proves first meeting throughout each cylinder. Among n mod243 the bank covers 27 classes by h=2, no additional through h=3, six more at h=4, none at h=5; these are the classes 49,59 mod81 added to 7 mod9. This is only the prescribed fresh asymptotic-ascent, cost-window compiler; neither bounded extra depth nor unrestricted Collatz is proved.

Replay in JS (BigInt exact):
```js

function info(w){let C=0n,a=0,idx=[],good=true;for(let j=0;j<w.length;j++){if(w[j]==='1'){C=3n*C+(1n<<BigInt(j));a++;idx.push(j)}if(3n**BigInt(a)<1n<<BigInt(j+1))good=false}return {C,a,idx,good}}
function mod(x,m){return ((x%m)+m)%m}
function residue(w){let r=0n,x=0n,A=1n,C=0n;for(let j=0;j<w.length;j++){let dj=(1n<<BigInt(j));x=(A*r+C)/dj;if((x&1n)!==BigInt(w[j]))r+=dj;if(w[j]==="1"){C=3n*C+dj;A*=3n}}return r}
function compile(w,h,d){
 let {C,a,idx}=info(w),B=w.length,L=B+d,r=a+h,p3=3n**BigInt(h),p2=1n<<BigInt(d),n0=residue(w),M=1n<<BigInt(B),V=[],out={h,d,visited:0,suffixes:0,pairs:0,ascent:0,fresh:0,minD:null,maxD:null,examples:[]};
 function prefix(max,j){
  if(j===0){let s=Array(L).fill("0");for(const i of V)s[i]="1";let v=s.join(""),z=info(v);let D=(p2*C-z.C)/(3n**BigInt(a));if((p2*C-z.C)%(3n**BigInt(a)))throw Error("bad");
   // Under exact endpoint equality, integrality of rival seed suffices for its word parity.
   let test=n0;while((p2*test+D)%p3)test+=M;
   let m=(p2*test+D)/p3,rv=residue(v);if(mod(m,1n<<BigInt(L))!==rv)throw Error("parity");
   out.pairs++;if(out.minD===null||D<BigInt(out.minD))out.minD=String(D);if(out.maxD===null||D>BigInt(out.maxD))out.maxD=String(D);
   if(z.good){out.ascent++;if(w.at(-1)!==v.at(-1)){out.fresh++;if(out.examples.length<8)out.examples.push({v,D:String(D),n0:String(test),M:String(M*p3),m:String(m)})}}
   return
  }
  for(let i=max;i>=j-1;i--){V.push(i);prefix(i-1,j-1);V.pop()}
 }
 function rec(i,max,c){out.visited++;if(i===a){out.suffixes++;prefix(max,h);return}
 let u=idx[a-1-i],t=mod((1n<<BigInt(d+u))-c,3n);if(t===0n)return;
 let lower=a+h-1-i;for(let j=max;j>=lower;j--){if((j%2?2n:1n)!==t)continue;V.push(j);rec(i+1,j-1,(c+(1n<<BigInt(j))-(1n<<BigInt(d+u)))/3n);V.pop()}
 }
 rec(0,L-1,0n);return out
}

const w="11110110110010110101101";
const rows=[];
for(let h=1;h<=5;h++)for(let d=h;2n**BigInt(d)<3n**BigInt(h);d++) rows.push(compile(w,h,d));
console.log(rows);
function pref(w){let a=0,C=0n,L=[[1n,0n,1n]];for(let j=0;j<w.length;j++){if(w[j]==="1"){a++;C=3n*C+(1n<<BigInt(j))}L.push([3n**BigInt(a),C,1n<<BigInt(j+1)])}return L}
for(const e of rows.find(x=>x.h===4&&x.d===6).examples.filter(e=>BigInt(e.n0)%9n!==7n)){
 let p=pref(w),q=pref(e.v),D=BigInt(e.D),roots=[];
 for(let j=0;j<p.length;j++)for(let k=0;k<q.length;k++){
 if(j===w.length&&k===e.v.length)continue;
 let [A,C,B]=p[j],[a,c,b]=q[k],u=81n*b*A-B*a*64n,z=B*(a*D+81n*c)-81n*b*C;
 if(!u&&!z)throw Error("earlier identical form");
 if(u&&z%u===0n&&z/u>0n)roots.push([j,k,String(z/u)]);
 }
 if(roots.some(x=>x[2]!=="7"))throw Error("earlier root");
 console.log(e,roots);
}
```

Three archive lenses:
- [Fifth split paired dyadic address](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-fifth-split-paired-dyadic-address.md) keeps height relative to the original seed rather than translating it with a dyadic chart.
- [Gap-diamond affine join obstruction](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-gap-diamond-integral-lifts-and-affine-join-obstruction.md) distinguishes ratio agreement from affine equality; the paired carry is an exact digit-level form of the latter.
- [Later-landing first ternary digit](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-later-landings-first-ternary-digit-through-85.md) reads the first live digit to select a named landing; here each successful carry forces one parity of the next odd position.
