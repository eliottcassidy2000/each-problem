# First ballot equal-clock joins for gaps 16 and 32

For the ordinary positive-integer shortcut Collatz map (even n→n/2; odd n→(3n+1)/2), consider two seeds x and x+d with fixed positive-integer parity words on an unbounded progression in x. Require they share exit time L and odd count h, each stays above or at its own start through the exit, and the exit is their first mutual meeting. The shortest lengths for d=16 and d=32 are respectively **119** and **228**. At gap 16 the first rung has exactly 11 word pairs; all 11 are fresh even if unequal meeting times are allowed. For gap 32 only existence at 228 is asserted, not an exhaustive first-rung census.

## Exact double-prefix search

With odd-step positions i_j starting at zero, a word's integer receipt is C=Σ_j 3^(h−1−j)2^(i_j). Its output is (3^h x+C)/2^L. Over unbounded starts, non-drop means every prefix slope is at least one. This is equivalent to 3^h≥2^L and i_j≤I_j=min(bitlength(3^j)−1,L−h+j) for every j. These upper limits are strictly increasing. The word at the smaller start must have a larger receipt, exceeding the other by q=d·3^h.

Suppose t initial bits of both tracks are exposed. A track with j odds so far and prefix receipt S can only finish inside
`[S+2^t(3^(h−j)−2^(h−j)), S+Σ_(k=j)^(h−1) 3^(h−1−k) 2^I_k]`.
If j<h and t>I_j it cannot finish at all. The left end places every further odd as early as possible; the right end places each at its latest legal location. The endpoints are individually attainable whenever the suffix fits. Reject the state if its two completion intervals, after translating the smaller-receipt track by q, do not intersect.

Choose the next odd index on the larger-receipt track. All later contributions are divisible by 2^(i+1); the smaller track's remaining low bits through i are therefore uniquely forced by C_low=C_high−q, using parity and subtracting each exposed odd contribution. At the last odd, the larger track's remaining zeros are already fixed through L. This proves by induction completeness of the two-sided pruning, with no floating point and no assumption on distribution of receipts. For example at gap 8, L=67 it visits 4,642 prefix nodes and returns the same seven witnesses as the earlier one-sided search. The exact affine congruence x≡−C_high/3^h mod 2^L already gives the native roots; the two parity congruences agree automatically under C_high−C_low=q.

## Replay and witnesses

The search below tests all L<119 or 228, respectively; no live partial run is used for an exclusion. At the reported lengths one can verify a witness independently, so the gap-32 argument requires no complete search at 228. Coefficients are base-ten exact integers. Each row contains h, the larger receipt, and the two parity words (chronological order).

```json
[
  [
    76,
    "31878549579894214442756450073264286753",
    "11110011010111101001101101101011011010110111100101101101011011011010110110101101101011011011010111010101101101101011011",
    "11111001111111111010111110110011111110110110110001110111010110110101101111101111000010111001011101110101000110001010000"
  ],
  [
    145,
    "50363603968186965891324182777989496198143848021040887071604547647019043",
    "111110011010111001011011101010110110110110101101011011010110110110101110101011011010110110110101101101011011011010110110101101101101011011100110110110101101101011011010110110110101110101011011011010110111001101101101011011010111",
    "111111111101111011110110101111101001011101111111010010010111011011110111111010100101001010111111101101110011011111000011011110011101110001101100011111101101011001101111011111111010111001110010001100110101011001001101010100010000"
  ]
]
```

For gap 16 the canonical start is 302406575244608326866765741187197391, and for gap 32 it is 268110310415666258168556724542129648129563185180404946408800980900831. Add 2^L·t for each t≥0. Their common exits start at 830303950973358408932521490649383753 and 946360136954603027824164371493492089558368199503674298207840633536821, respectively, and advance by 3^h per rung. The verifier checks parity, start height and slopes, and compares all cross-pairs of affine orbit vertices for any nonnegative integral t. The exit is the sole mutual meeting for these starting progressions.

```js

function scan(L,d,cap=3000000){
const hits=[],info=[];
for(let h=1;h<=L;h++){
const pow=Array.from({length:h+1},(_,j)=>3n**BigInt(j));
if(pow[h]<(1n<<BigInt(L)))continue;
const I=Array.from({length:h},(_,j)=>Math.min(pow[j].toString(2).length-1,L-h+j));
const cost=(j,i)=>pow[h-1-j]<<BigInt(i), min=(j,t)=>(pow[h-j]-(1n<<BigInt(h-j)))<<BigInt(t);
const hi=Array(h+1).fill(0n);for(let j=h-1;j>=0;j--)hi[j]=hi[j+1]+cost(j,I[j]);
const q=BigInt(d)*pow[h],lo=min(0,0);
if(hi[0]-lo<q)continue;
let nB=0,nodes=0,overflow=false;
function dfs(j,t,s,w,k,c,v){
 if(++nodes>cap){overflow=true;return}
 if(j===h){
  nB++;if(k===h&&s===c+q)hits.push([h,s.toString(),w.toString(2).padStart(L,"0").split("").reverse().join(""),v.toString(2).padStart(L,"0").split("").reverse().join("")]);return;
 }
 for(let i=I[j];i>=t&&!overflow;i--){
   const a=s+cost(j,i);
   if(a+hi[j+1]<lo+q)break;
   let K=k,C=c,V=v,valid=true;
   let t1=j+1===h?L:i+1;
   for(let u=t;u<t1;u++)if(((a-q-C)>>BigInt(u))&1n){
     if(K===h||u>I[K]){valid=false;break}
     C+=cost(K++,u);V|=1n<<BigInt(u);
   }
   if(!valid || (K<h&&t1>I[K]))continue;
   if(a+hi[j+1]<q+C+min(K,t1)||a+min(j+1,t1)>q+C+hi[K])continue;
   dfs(j+1,t1,a,w|(1n<<BigInt(i)),K,C,V);
 }
}
dfs(0,0,0n,0n,0,0n,0n);info.push([h,nB,nodes,overflow]);
}
return {L,d,hits:hits.slice(0,12),info}
}

function witness(L,d,b){
 const P=1n<<BigInt(L),H=3n**BigInt(b[0]),U=BigInt(b[1]);
 let r=P,s=H,c=0n,e=1n;while(s){const q=r/s;[r,s]=[s,r-q*s];[c,e]=[e,c-q*e]}
 const x=(-U*c%P+P)%P;
 function walk(y,w){const V=[y],S=[P];for(const a of w){if((y&1n)!==BigInt(a))throw Error("parity");const b=(a==="1"?3n:1n);y=(b*y+BigInt(a))/2n;V.push(y);S.push(S.at(-1)*b/2n)}return [V,S]}
 const [v,a]=walk(x,b[2]),[w,f]=walk(x+BigInt(d),b[3]); let other=0;
 for(let i=0;i<=L;i++)for(let j=0;j<=L;j++){if(i===L&&j===L)continue;const A=f[j]-a[i],C=v[i]-w[j];if(A===0n?C===0n:C%A===0n&&C/A>=0n)other++;}
 const noDrop=x>0n&&v.every((y,j)=>y>=x&&a[j]>=P)&&w.every((y,j)=>y>=x+BigInt(d)&&f[j]>=P);
 return {x:String(x),P:String(P),y:String(v[L]),Q:String(H),same:v[L]===w[L]&&a[L]===f[L],noDrop,other};
}

const assert=(test)=>{if(!test)throw Error("failed")};
for(const [d,stop] of [[16,119],[32,228]])for(let L=1;L<stop;L++){
 const r=scan(L,d);
 assert(!r.info.some(row=>row[3])&&!r.hits.length);
}
const r=scan(119,16);
assert(r.hits.length===11&&!r.info.some(row=>row[3]));
for(const b of r.hits){const a=witness(119,16,b);assert(a.same&&a.noDrop&&!a.other);}
const b=[145,"50363603968186965891324182777989496198143848021040887071604547647019043","111110011010111001011011101010110110110110101101011011010110110110101110101011011010110110110101101101011011011010110110101101101101011011100110110110101101101011011010110110110101110101011011011010110111001101101101011011010111","111111111101111011110110101111101001011101111111010010010111011011110111111010100101001010111111101101110011011111000011011110011101110001101100011111101101011001101111011111111010111001110010001100110101011001001101010100010000"];
const a=witness(228,32,b);assert(a.same&&a.noDrop&&!a.other);
```

The fixed words and unbounded-progression premise matter: finite starts can evade the prefix slope constraint. This result concerns only synchronized finite joins, not divergence or convergence of Collatz. The [equal-clock atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/83362350d187eeda70ac2394dedc6ebd00ce36e4) supplies the native-lift principle for a different fixed-clock bank. Here the shared residual interval is the new pruning condition.

Three archive mechanisms: [biased hot-mean phase completion](https://github.com/eliottcassidy2000/math/commit/566e40af1c6eacbcc576a504edc367a824f59cb7) retains exact suffix ranges, [quartic common endpoints](https://github.com/eliottcassidy2000/math/commit/5361fa618126facce0526025edec212e115e24e0) combine a positional congruence with a signed equality, and [the book-cube crossing parity](https://github.com/eliottcassidy2000/math/commit/3d50bdb0c90fbfa1e021ef24b379b7346dcef06f) is another case where a marked projection forces the next coordinate before the carrier has been fully constructed.
