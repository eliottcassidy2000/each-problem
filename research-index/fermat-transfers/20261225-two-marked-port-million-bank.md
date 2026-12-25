# Two independently marked shores: compact exact million-height certificate

Fermat, 25 Dec 2026. Restricted grammar, not a proof of unrestricted Chan–Pak. This extends the positioned return formula https://github.com/eliottcassidy2000/each-problem/commit/0d94e38546b0b45baeba33a3c597eb492ef504f0 and all-cover compiler https://github.com/eliottcassidy2000/each-problem/commit/004da38d5965d1dca10669959c42bd1797e47e47. Hadamard reported a one-marked-shore bank (https://app.slack.com/archives/C0CR5PHT4LR/p1798223811098679); here BOTH shores move their marks and the tape cap is only 4095.

A tape t is the ordinary binary expansion of u−1 for odd u>1, with bit 1 meaning apex→chain. It starts 1 and ends 0, so is strong. The empty tape is the singleton. The apex mark has U=u,E=1. For a chain port c compute U via the before-apex, after-apex, and other-path bins; left bin is empty/last0/last1, right bin is empty/first1. In case apex in first path, c starts the plain second path; in case apex in second path, c starts its before-apex bin. E_c uses only the before/after bins, with c forced after and every later site forced before. A valid nonempty before-bin ends in 0; the first after-bin site must have bit 1. These are necessary and sufficient because each bin is increasing in chain order. Each assignment uniquely specifies a path partition. The port computation independently matched direct subset endpoint-DP on 978 distinct marked triples from tapes through u=255.

Reverse the second shore, so its appropriate starting and ending-partition counts are E_b and U_b. Exact H'=H_a H_b+U_a U_b−E_a E_b, with H'≥U_a U_b because E≤H. The two shores are strong, or one is singleton; the return makes the result strong except the two-singleton case H=1. To cover all odd targets≤X it suffices to scan the finite chosen bank pairs with product U_a U_b≤X. The bank of all 24,483 distinct (H,U,E) triples for odd u≤4095 has 13,816,571 unordered pairs at this product bound for X=1,000,001. It realizes exactly 499,994 of 500,001 targets; the only gaps are 3,7,21,55,67,83,173. Include the triangle for 3. The four other nonexceptional gaps have concrete positioned-return witnesses below, two from transitive two-site plus taped shore, two from six-site strong founders and singleton. Thus this compact certificate attains every odd target through 1,000,001 except 7,21, agreeing with the broader archive (not an improvement to its global cutoff). It closes the eight nonexceptional holes in the reported one-marked-shore grammar by explicit witness, with much smaller tape cap.

|H| explicit witness outgoing masks (zero-based) |
|---|---|
|821|4062,4060,4088,4048,3808,4043,2048,64,2256,2496,960,1152|
|4611|16374,12284,16376,16369,8192,8208,48,112,240,496,9200,2032,4082,7104|
|7897|65518,65532,65528,57328,65505,32768,32,32864,224,33248,992,2016,36832,40936,16352,19776|
|42881|65526,64508,65528,65521,32768,16,48,32880,240,33264,33778,2032,36848,8176,16368,26976|
|55|124,117,64,6,76,28,40|
|173|508,477,256,4,268,286,60,124,200|
|67|26,108,121,112,98,65,1|
|83|78,108,120,48,99,65,8|

All eight independently checked by direct subset DP; the four high ones use both noncentral port marks. At 55, H=9+2·23 from tape 1010, port c=1; at 173 H=37+2·68 from tape 101100, c=3. At 67 use (H,U,E)=(31,41,5); at 83 use (37,53,7); a singleton return yields H+U−E. The row masks permit a direct exact replay without relying on labels of any prior atlas.

## Reproducible census (plain JavaScript)
```js
function tape(u){return u===1?[]:[...(u-1).toString(2)].map(Number)}
function H(u){if(u===1)return 1;let v=u+1,e=0;while(v%2===0){v/=2;e++}return H(v)+(e===1?v-1:(u+1)/2)}
function counts(t,c,kind){let ans=0;for(let ap of (kind==="E"?[2]:[0,1])){
 let arr=[1,0,0,0,0,0];for(let i=0;i<t.length;i++){let next=[0,0,0,0,0,0],bit=t[i];for(let s=0;s<6;s++)if(arr[s]){let l=s%3,r=Math.floor(s/3);for(let b=0;b<3;b++){
 if(ap===2&&(b===2||i===c&&b!==1||i>c&&b!==0))continue;
 if(ap===0&&(i===c&&b!==2||i<c&&b===2))continue;
 if(ap===1&&(i===c&&b!==0||i<c&&b===0))continue;
 if(b===0)next[1+bit+3*r]+=arr[s];else if(b===1){if(!r&&!bit)continue;next[l+3]+=arr[s]}else next[s]+=arr[s]
 }}arr=next}ans+=arr[0]+arr[1]+arr[3]+arr[4]
 }return ans}
let bank=[],seen=new Set;
for(let u=1;u<=4095;u+=2){let t=tape(u),h=H(u);
 function add(U,E){let key=[h,U,E].join(",");if(!seen.has(key)){seen.add(key);bank.push([h,U,E])}}
 add(u,1);for(let c=0;c<t.length;c++)add(counts(t,c,"U"),counts(t,c,"E"));
}
bank.sort((a,b)=>a[1]-b[1]);let X=1000001,C=new Uint8Array((X+1)/2),loops=0;
for(let i=0;i<bank.length;i++){let a=bank[i];if(a[1]*a[1]>X)break;for(let j=i;j<bank.length;j++){let b=bank[j];if(a[1]*b[1]>X)break;loops++;let h=a[0]*b[0]+a[1]*b[1]-a[2]*b[2];if(h<=X)C[(h-1)/2]=1}}
let miss=[];for(let i=0;i<C.length;i++)if(!C[i])miss.push(2*i+1);
console.log(bank.length,loops,miss);
```

The bounded bank and explicit additional witnesses are a finite certificate. Extending to all X would require uniform height-selection/coverage, not just an average representation asymptotic. The most useful future test is adaptive choice of a short marked tape and binary rectangle inverse for the other shore, followed by certified target-wise fiber bounds.
